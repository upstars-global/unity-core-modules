import { type IResult } from "ua-parser-js";
export interface IPlatformState {
    isMobile: boolean;
    transitionName: string;
    /**
     * @deprecated This property will be removed. use `ua` property from userAgentHints instead
     */
    userAgent?: string;
    userAgentHints?: IResult;
}
export declare const getUserAgentPlatform: (uaHints?: IResult) => Promise<IPlatformState>;
