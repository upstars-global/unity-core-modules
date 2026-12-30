import { type CloudflareChallengeContext } from "../../models/cloudflareChallenge";
interface IHttpParams {
    headers?: Record<string, string>;
    locale?: string;
}
export interface RequestConfig {
    method?: string;
    headers?: Record<string, string>;
    body?: unknown;
    data?: unknown;
    timeout?: number;
    url?: string;
    params?: Record<string, unknown>;
    challengeContext?: CloudflareChallengeContext;
    withCredentials?: boolean;
}
export interface HttpResponse<T = unknown> {
    data: T;
    status: number;
    statusText: string;
    headers: Headers;
    config: RequestConfig;
}
export interface HttpError extends Error {
    response?: {
        status: number;
        statusText: string;
        data: unknown;
        headers: Headers;
    };
    config?: RequestConfig;
}
export declare const isHttpError: (error: unknown) => error is HttpError;
declare class HttpClient {
    private readonly baseURL;
    private readonly defaultHeaders;
    private readonly timeout;
    private readonly responseInterceptors;
    constructor(config: {
        baseURL: string;
        timeout: number;
        headers: Record<string, string>;
    });
    private fetchWithTimeout;
    private retryRequest;
    private buildUrl;
    private parseResponse;
    private request;
    private applyResponseInterceptors;
    private applyErrorInterceptors;
    get<T = unknown>(url: string, config?: Omit<RequestConfig, "method" | "url">): Promise<HttpResponse<T>>;
    post<T = unknown>(url: string, data?: unknown, config?: Omit<RequestConfig, "method" | "url" | "body">): Promise<HttpResponse<T>>;
    put<T = unknown>(url: string, data?: unknown, config?: Omit<RequestConfig, "method" | "url" | "body">): Promise<HttpResponse<T>>;
    delete<T = unknown>(url: string, config?: Omit<RequestConfig, "method" | "url">): Promise<HttpResponse<T>>;
    patch<T = unknown>(url: string, data?: unknown, config?: Omit<RequestConfig, "method" | "url" | "body">): Promise<HttpResponse<T>>;
    get interceptors(): {
        response: {
            use: (fulfilled: (response: HttpResponse) => HttpResponse, rejected: (error: HttpError) => Promise<HttpError>) => void;
        };
    };
    get defaults(): {
        transitional: {
            silentJSONParsing: boolean;
            forcedJSONParsing: boolean;
            clarifyTimeoutError: boolean;
        };
    };
}
export declare function http({ headers, locale }?: IHttpParams): HttpClient;
export {};
