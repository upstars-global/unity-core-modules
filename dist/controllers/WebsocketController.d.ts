import type { IBus } from "../models/browser";
export declare const CHANNELS_TYPE_PUBLIC = "public";
export declare const CHANNELS_TYPE_PRIVATE = "private";
declare function init(bus: IBus): void;
declare function start(): Promise<void>;
declare function startBetting(url: string): Promise<void>;
declare const _default: {
    init: typeof init;
    start: typeof start;
    startBetting: typeof startBetting;
};
export default _default;
