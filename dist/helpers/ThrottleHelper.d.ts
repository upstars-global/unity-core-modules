export declare function throttle<TArgs extends unknown[], TThis>(func: (this: TThis, ...args: TArgs) => unknown, wait?: number, immediate?: boolean): (this: TThis, ...args: TArgs) => void;
