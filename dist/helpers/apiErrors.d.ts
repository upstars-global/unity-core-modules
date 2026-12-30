export type ApiError = {
    response?: {
        data?: unknown;
    };
};
export declare const isApiError: (error: unknown) => error is ApiError;
