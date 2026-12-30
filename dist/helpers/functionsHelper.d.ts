export declare function wait(duration: number): Promise<unknown>;
export declare function addScript(src: string, { defer, async }?: {
    defer?: boolean | undefined;
    async?: boolean | undefined;
}, callback?: () => void): Promise<void>;
