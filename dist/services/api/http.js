import { log } from "../../controllers/Logger.js";
import { getUnityConfig } from "../../core/registry.js";
import { isServer } from "../../helpers/ssrHelpers.js";
import { EventBus, BUS_EVENTS } from "../../plugins/EventBus.js";
const SERVER_TIMEOUT = 8e3;
const CLIENT_TIMEOUT = 3e4;
const RETRY_COUNT = 6;
const URL_PART_BEFORE_QUERY = 0;
const RETRY_CONDITION = {
  "Network Error": true,
  [`timeout of ${CLIENT_TIMEOUT}ms exceeded`]: true,
  "timeout of 1ms exceeded": true
};
const timeout = isServer ? SERVER_TIMEOUT : CLIENT_TIMEOUT;
function isCloudflareChallengeHeaders(headers) {
  if (!headers) {
    return false;
  }
  return headers.get("cf-mitigated") === "challenge" || headers.get("x-cf-challenge-detected") === "1";
}
const isHttpError = (error) => {
  if (!error || typeof error !== "object") {
    return false;
  }
  const maybeError = error;
  return typeof maybeError.message === "string" && ("response" in maybeError || "config" in maybeError);
};
class HttpClient {
  baseURL;
  defaultHeaders;
  timeout;
  responseInterceptors = [];
  constructor(config) {
    this.baseURL = config.baseURL;
    this.defaultHeaders = config.headers;
    this.timeout = config.timeout;
  }
  async fetchWithTimeout(url, options) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);
    try {
      return await fetch(url, {
        ...options,
        signal: controller.signal
      });
    } catch (error) {
      if (error.name === "AbortError") {
        throw new Error(`timeout of ${this.timeout}ms exceeded`);
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  }
  async retryRequest(url, options, retries = RETRY_COUNT) {
    let lastError = new Error("Max retries exceeded");
    for (let i = 0; i <= retries; i++) {
      try {
        return await this.fetchWithTimeout(url, options);
      } catch (error) {
        lastError = error;
        const shouldRetry = lastError.message in RETRY_CONDITION;
        if (i === retries || !shouldRetry) {
          throw lastError;
        }
        const delay = Math.pow(2, i) * 1e3 + Math.random() * 1e3;
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
    throw lastError;
  }
  buildUrl(url) {
    if (url.startsWith("http")) {
      return url;
    }
    if (this.baseURL === "/") {
      return url.startsWith("/") ? url : `/${url}`;
    }
    return `${this.baseURL}${url.startsWith("/") ? url : `/${url}`}`;
  }
  async parseResponse(response) {
    if (response.status === 204) {
      return null;
    }
    const text = await response.text();
    if (!text) {
      return null;
    }
    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  }
  async request(config) {
    const requestStartTime = Date.now();
    let url = this.buildUrl(config.url || "");
    const headers = { ...this.defaultHeaders, ...config.headers };
    if (config.params) {
      const params = new URLSearchParams();
      for (const key of Object.keys(config.params)) {
        const value = config.params[key];
        if (value !== null && value !== void 0) {
          params.append(key, String(value));
        }
      }
      const queryString = params.toString();
      if (queryString) {
        url = `${url}${url.includes("?") ? "&" : "?"}${queryString}`;
      }
    }
    let body = void 0;
    if (config.body || config.data) {
      const bodyData = config.body || config.data;
      if (bodyData instanceof FormData) {
        body = bodyData;
        const contentTypeKey = Object.keys(headers).find((key) => key.toLowerCase() === "content-type");
        if (contentTypeKey) {
          delete headers[contentTypeKey];
        }
      } else {
        headers["Content-Type"] = headers["Content-Type"] || "application/json";
        body = JSON.stringify(bodyData);
      }
    }
    const options = {
      method: config.method || "GET",
      headers,
      body
    };
    const configWithTiming = { ...config, request_start_time: requestStartTime };
    try {
      const response = isServer ? await this.fetchWithTimeout(url, options) : await this.retryRequest(url, options);
      const responseData = await this.parseResponse(response);
      const httpResponse = {
        data: responseData,
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        config: configWithTiming
      };
      if (!response.ok) {
        const error = new Error(`HTTP ${response.status}: ${response.statusText}`);
        error.response = {
          status: response.status,
          statusText: response.statusText,
          data: responseData,
          headers: response.headers
        };
        error.config = configWithTiming;
        throw error;
      }
      return this.applyResponseInterceptors(httpResponse);
    } catch (error) {
      const httpError = error;
      httpError.config = configWithTiming;
      throw await this.applyErrorInterceptors(httpError);
    }
  }
  applyResponseInterceptors(response) {
    return this.responseInterceptors.reduce(
      (result, interceptor) => interceptor.fulfilled(result),
      response
    );
  }
  async applyErrorInterceptors(error) {
    let result = error;
    for (const interceptor of this.responseInterceptors) {
      result = await interceptor.rejected(result);
    }
    return result;
  }
  get(url, config) {
    return this.request({ ...config, method: "GET", url });
  }
  post(url, data, config) {
    return this.request({ ...config, method: "POST", url, body: data });
  }
  put(url, data, config) {
    return this.request({ ...config, method: "PUT", url, body: data });
  }
  delete(url, config) {
    return this.request({ ...config, method: "DELETE", url });
  }
  patch(url, data, config) {
    return this.request({ ...config, method: "PATCH", url, body: data });
  }
  get interceptors() {
    return {
      response: {
        use: (fulfilled, rejected) => {
          this.responseInterceptors.push({ fulfilled, rejected });
        }
      }
    };
  }
  get defaults() {
    return {
      transitional: {
        silentJSONParsing: true,
        forcedJSONParsing: true,
        clarifyTimeoutError: false
      }
    };
  }
}
function http({ headers, locale } = {}) {
  const clientHeaders = {
    "Accept": "application/json, text/plain, */*",
    "X-Requested-With": "XMLHttpRequest",
    "X-Content-Policy": "4",
    ...headers || {}
  };
  if (isServer && locale) {
    clientHeaders.Cookie = `locale=${getUnityConfig("locales").cookieByLocale[locale]};`;
  }
  const client = new HttpClient({
    baseURL: isServer ? "http://localhost:2004" : "/",
    timeout,
    headers: clientHeaders
  });
  client.interceptors.response.use((response) => {
    return response;
  }, (error) => {
    if (!isServer && isCloudflareChallengeHeaders(error.response?.headers)) {
      const challengePayload = {
        method: error.config?.method,
        status: error.response?.status,
        url: error.config?.url,
        reason: error.config?.challengeContext?.reason,
        returnTo: error.config?.challengeContext?.returnTo
      };
      EventBus.$emit(BUS_EVENTS.CF_CHALLENGE_REQUIRED, challengePayload);
    }
    if (error.response?.status === 401) {
      EventBus.$emit(BUS_EVENTS.AUTH_ERROR);
    }
    if (error.response?.status === 503) {
      if (error.response.headers?.get("x-maintenance-mode")) {
        EventBus.$emit(BUS_EVENTS.MAINTENANCE_MODE);
      }
    }
    if (error?.config?.url) {
      let apiLabel = error.config.url.replace("/api/", "").replace(/\//g, "_").toUpperCase();
      if (apiLabel.indexOf("?") > -1) {
        apiLabel = apiLabel.split("?")[URL_PART_BEFORE_QUERY];
      }
      log.error(`LOAD_${apiLabel}_ERROR`, error);
    }
    return Promise.reject(error);
  });
  return client;
}
export {
  http,
  isHttpError
};
//# sourceMappingURL=http.js.map
