class Logger {
  $isServer;
  $context;
  callback;
  // @ts-expect-error -- TS7006: Parameter 'isServer' implicitly has an 'any' type.; TS7006: Parameter 'context' implicitly has an 'any' type.; TS7006: Parameter 'callback' implicitly has an 'any' type.; TS7006: Parameter 'scope' implicitly has an 'any' type.
  constructor(isServer, context, callback, scope) {
    this.$isServer = isServer;
    this.$context = Object.assign({}, context);
    this.callback = callback;
    const methods = Logger.getMethods();
    methods.map((method) => {
      scope[method] = (...args) => {
        return this.handler(method, ...args);
      };
    });
  }
  static getMethods() {
    return [
      "info",
      "warn",
      "error"
    ];
  }
  // @ts-expect-error -- TS7006: Parameter 'obj' implicitly has an 'any' type.
  processValue(obj) {
    const result = {};
    if (typeof obj === "object") {
      for (const name in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, name) && name !== "state") {
          if (name[0] === "_") {
            continue;
          }
          const value = obj[name];
          if (typeof value === "string") {
            result[name] = value;
          } else {
            result[name] = JSON.stringify(value);
          }
        }
      }
    }
    return result;
  }
  // @ts-expect-error -- TS7006: Parameter 'method' implicitly has an 'any' type.; TS7006: Parameter 'lab' implicitly has an 'any' type.
  handler(method, lab, err = {}) {
    let label = lab;
    let error = err;
    if (typeof label !== "string" && typeof error === "undefined") {
      error = label;
      label = "";
    }
    const obj = {
      label,
      level_name: method.toUpperCase(),
      remote_addr: this.$context.userIp,
      datetime: (/* @__PURE__ */ new Date()).toISOString(),
      type: this.$context.type,
      rid: this.$context["x-request-id"],
      // @ts-expect-error -- TS2339: Property 'message' does not exist on type '{}'.
      message: error.message
    };
    if (error.response) {
      obj.http_status = error.response.status;
      obj.http_status_text = error.response.statusText;
      if (error.response.data) {
        obj.phpError = this.processValue(error.response.data.error);
      }
    }
    if (error.config) {
      obj.request_url = error.config.url;
      obj.request_method = error.config.method;
      if (error.config.request_start_time) {
        obj.request_duration_ms = Date.now() - error.config.request_start_time;
        obj.request_start_time = error.config.request_start_time;
      }
    }
    obj.is_ssr = this.$isServer;
    obj.context = this.processValue(this.$context);
    if (DEV) {
      if (err instanceof Error) {
        return err;
      }
      return new Error(err);
    }
    this.callback(obj);
  }
}
const log = {
  init(config, callback) {
    new Logger(config.isServer, config.context, callback, this);
  }
};
export {
  log
};
//# sourceMappingURL=Logger.js.map
