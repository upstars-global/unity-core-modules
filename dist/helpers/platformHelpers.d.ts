import type { IResult } from "ua-parser-js";
export declare function isAndroidUserAgent(uaHints: IResult): boolean;
export declare function isIOSUserAgent(uaHints: IResult): boolean;
export declare function getBrowserName(uaHints: IResult): string | undefined;
