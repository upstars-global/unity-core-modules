interface IPromiseMemoizerParams {
    cacheResult?: boolean;
}
type PromiseMemoizerCallback<T> = T & {
    clearCache(): void;
};
type PromisedFunc<R> = () => Promise<R>;
export declare function promiseMemoizer<R, T extends PromisedFunc<R> = PromisedFunc<R>>(promiseCallback: T, params?: IPromiseMemoizerParams): PromiseMemoizerCallback<T>;
export declare const promiseAll: (promises: Array<Promise<unknown>>) => Promise<void>;
export declare const loadStartData: (store: unknown) => never[];
export {};
