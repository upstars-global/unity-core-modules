import type { IPlatformState } from "../helpers/userAgentPlatform";
export declare const useRootStore: import("pinia").StoreDefinition<"rootStore", Pick<{
    platform: import("vue").Ref<{
        isMobile: boolean;
        transitionName: string;
        userAgent?: string | undefined;
        userAgentHints?: {
            ua: string;
            browser: {
                name?: string | undefined;
                version?: string | undefined;
                major?: string | undefined;
                type?: import("ua-parser-js").BrowserTypes | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
                withFeatureCheck: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
            };
            cpu: {
                architecture?: import("ua-parser-js").CPUArchs | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
                withFeatureCheck: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
            };
            device: {
                type?: import("ua-parser-js").DeviceTypes | undefined;
                vendor?: string | undefined;
                model?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
                withFeatureCheck: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
            };
            engine: {
                name?: import("ua-parser-js").EngineNames | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
                withFeatureCheck: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
            };
            os: {
                name?: string | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
                withFeatureCheck: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
            };
            is: (val: string) => boolean;
            toString: () => string;
            withClientHints: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
            withFeatureCheck: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
        } | undefined;
    } | null, IPlatformState | {
        isMobile: boolean;
        transitionName: string;
        userAgent?: string | undefined;
        userAgentHints?: {
            ua: string;
            browser: {
                name?: string | undefined;
                version?: string | undefined;
                major?: string | undefined;
                type?: import("ua-parser-js").BrowserTypes | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
                withFeatureCheck: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
            };
            cpu: {
                architecture?: import("ua-parser-js").CPUArchs | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
                withFeatureCheck: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
            };
            device: {
                type?: import("ua-parser-js").DeviceTypes | undefined;
                vendor?: string | undefined;
                model?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
                withFeatureCheck: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
            };
            engine: {
                name?: import("ua-parser-js").EngineNames | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
                withFeatureCheck: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
            };
            os: {
                name?: string | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
                withFeatureCheck: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
            };
            is: (val: string) => boolean;
            toString: () => string;
            withClientHints: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
            withFeatureCheck: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
        } | undefined;
    } | null>;
    gamePage: import("vue").Ref<boolean, boolean>;
    isMobile: import("vue").ComputedRef<boolean | null>;
    isGamePage: import("vue").ComputedRef<boolean>;
    transitionName: import("vue").ComputedRef<string | null>;
    getPlatform: import("vue").ComputedRef<{
        isMobile: boolean;
        transitionName: string;
        userAgent?: string | undefined;
        userAgentHints?: {
            ua: string;
            browser: {
                name?: string | undefined;
                version?: string | undefined;
                major?: string | undefined;
                type?: import("ua-parser-js").BrowserTypes | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
                withFeatureCheck: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
            };
            cpu: {
                architecture?: import("ua-parser-js").CPUArchs | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
                withFeatureCheck: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
            };
            device: {
                type?: import("ua-parser-js").DeviceTypes | undefined;
                vendor?: string | undefined;
                model?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
                withFeatureCheck: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
            };
            engine: {
                name?: import("ua-parser-js").EngineNames | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
                withFeatureCheck: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
            };
            os: {
                name?: string | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
                withFeatureCheck: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
            };
            is: (val: string) => boolean;
            toString: () => string;
            withClientHints: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
            withFeatureCheck: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
        } | undefined;
    } | null>;
    isAndroidPlatform: import("vue").ComputedRef<boolean>;
    isIOSPlatform: import("vue").ComputedRef<boolean>;
    getBrowser: import("vue").ComputedRef<string | undefined>;
    setGamePage: (data: boolean) => void;
    setPlatform: (data: IPlatformState) => void;
}, "platform" | "gamePage">, Pick<{
    platform: import("vue").Ref<{
        isMobile: boolean;
        transitionName: string;
        userAgent?: string | undefined;
        userAgentHints?: {
            ua: string;
            browser: {
                name?: string | undefined;
                version?: string | undefined;
                major?: string | undefined;
                type?: import("ua-parser-js").BrowserTypes | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
                withFeatureCheck: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
            };
            cpu: {
                architecture?: import("ua-parser-js").CPUArchs | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
                withFeatureCheck: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
            };
            device: {
                type?: import("ua-parser-js").DeviceTypes | undefined;
                vendor?: string | undefined;
                model?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
                withFeatureCheck: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
            };
            engine: {
                name?: import("ua-parser-js").EngineNames | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
                withFeatureCheck: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
            };
            os: {
                name?: string | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
                withFeatureCheck: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
            };
            is: (val: string) => boolean;
            toString: () => string;
            withClientHints: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
            withFeatureCheck: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
        } | undefined;
    } | null, IPlatformState | {
        isMobile: boolean;
        transitionName: string;
        userAgent?: string | undefined;
        userAgentHints?: {
            ua: string;
            browser: {
                name?: string | undefined;
                version?: string | undefined;
                major?: string | undefined;
                type?: import("ua-parser-js").BrowserTypes | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
                withFeatureCheck: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
            };
            cpu: {
                architecture?: import("ua-parser-js").CPUArchs | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
                withFeatureCheck: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
            };
            device: {
                type?: import("ua-parser-js").DeviceTypes | undefined;
                vendor?: string | undefined;
                model?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
                withFeatureCheck: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
            };
            engine: {
                name?: import("ua-parser-js").EngineNames | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
                withFeatureCheck: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
            };
            os: {
                name?: string | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
                withFeatureCheck: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
            };
            is: (val: string) => boolean;
            toString: () => string;
            withClientHints: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
            withFeatureCheck: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
        } | undefined;
    } | null>;
    gamePage: import("vue").Ref<boolean, boolean>;
    isMobile: import("vue").ComputedRef<boolean | null>;
    isGamePage: import("vue").ComputedRef<boolean>;
    transitionName: import("vue").ComputedRef<string | null>;
    getPlatform: import("vue").ComputedRef<{
        isMobile: boolean;
        transitionName: string;
        userAgent?: string | undefined;
        userAgentHints?: {
            ua: string;
            browser: {
                name?: string | undefined;
                version?: string | undefined;
                major?: string | undefined;
                type?: import("ua-parser-js").BrowserTypes | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
                withFeatureCheck: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
            };
            cpu: {
                architecture?: import("ua-parser-js").CPUArchs | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
                withFeatureCheck: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
            };
            device: {
                type?: import("ua-parser-js").DeviceTypes | undefined;
                vendor?: string | undefined;
                model?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
                withFeatureCheck: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
            };
            engine: {
                name?: import("ua-parser-js").EngineNames | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
                withFeatureCheck: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
            };
            os: {
                name?: string | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
                withFeatureCheck: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
            };
            is: (val: string) => boolean;
            toString: () => string;
            withClientHints: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
            withFeatureCheck: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
        } | undefined;
    } | null>;
    isAndroidPlatform: import("vue").ComputedRef<boolean>;
    isIOSPlatform: import("vue").ComputedRef<boolean>;
    getBrowser: import("vue").ComputedRef<string | undefined>;
    setGamePage: (data: boolean) => void;
    setPlatform: (data: IPlatformState) => void;
}, "isMobile" | "transitionName" | "isGamePage" | "getPlatform" | "isAndroidPlatform" | "isIOSPlatform" | "getBrowser">, Pick<{
    platform: import("vue").Ref<{
        isMobile: boolean;
        transitionName: string;
        userAgent?: string | undefined;
        userAgentHints?: {
            ua: string;
            browser: {
                name?: string | undefined;
                version?: string | undefined;
                major?: string | undefined;
                type?: import("ua-parser-js").BrowserTypes | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
                withFeatureCheck: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
            };
            cpu: {
                architecture?: import("ua-parser-js").CPUArchs | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
                withFeatureCheck: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
            };
            device: {
                type?: import("ua-parser-js").DeviceTypes | undefined;
                vendor?: string | undefined;
                model?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
                withFeatureCheck: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
            };
            engine: {
                name?: import("ua-parser-js").EngineNames | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
                withFeatureCheck: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
            };
            os: {
                name?: string | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
                withFeatureCheck: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
            };
            is: (val: string) => boolean;
            toString: () => string;
            withClientHints: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
            withFeatureCheck: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
        } | undefined;
    } | null, IPlatformState | {
        isMobile: boolean;
        transitionName: string;
        userAgent?: string | undefined;
        userAgentHints?: {
            ua: string;
            browser: {
                name?: string | undefined;
                version?: string | undefined;
                major?: string | undefined;
                type?: import("ua-parser-js").BrowserTypes | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
                withFeatureCheck: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
            };
            cpu: {
                architecture?: import("ua-parser-js").CPUArchs | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
                withFeatureCheck: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
            };
            device: {
                type?: import("ua-parser-js").DeviceTypes | undefined;
                vendor?: string | undefined;
                model?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
                withFeatureCheck: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
            };
            engine: {
                name?: import("ua-parser-js").EngineNames | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
                withFeatureCheck: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
            };
            os: {
                name?: string | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
                withFeatureCheck: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
            };
            is: (val: string) => boolean;
            toString: () => string;
            withClientHints: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
            withFeatureCheck: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
        } | undefined;
    } | null>;
    gamePage: import("vue").Ref<boolean, boolean>;
    isMobile: import("vue").ComputedRef<boolean | null>;
    isGamePage: import("vue").ComputedRef<boolean>;
    transitionName: import("vue").ComputedRef<string | null>;
    getPlatform: import("vue").ComputedRef<{
        isMobile: boolean;
        transitionName: string;
        userAgent?: string | undefined;
        userAgentHints?: {
            ua: string;
            browser: {
                name?: string | undefined;
                version?: string | undefined;
                major?: string | undefined;
                type?: import("ua-parser-js").BrowserTypes | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
                withFeatureCheck: () => import("ua-parser-js").IBrowser | PromiseLike<import("ua-parser-js").IBrowser>;
            };
            cpu: {
                architecture?: import("ua-parser-js").CPUArchs | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
                withFeatureCheck: () => import("ua-parser-js").ICPU | PromiseLike<import("ua-parser-js").ICPU>;
            };
            device: {
                type?: import("ua-parser-js").DeviceTypes | undefined;
                vendor?: string | undefined;
                model?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
                withFeatureCheck: () => import("ua-parser-js").IDevice | PromiseLike<import("ua-parser-js").IDevice>;
            };
            engine: {
                name?: import("ua-parser-js").EngineNames | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
                withFeatureCheck: () => import("ua-parser-js").IEngine | PromiseLike<import("ua-parser-js").IEngine>;
            };
            os: {
                name?: string | undefined;
                version?: string | undefined;
                is: (val: string) => boolean;
                toString: () => string;
                withClientHints: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
                withFeatureCheck: () => import("ua-parser-js").IOS | PromiseLike<import("ua-parser-js").IOS>;
            };
            is: (val: string) => boolean;
            toString: () => string;
            withClientHints: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
            withFeatureCheck: () => import("ua-parser-js").IResult | PromiseLike<import("ua-parser-js").IResult>;
        } | undefined;
    } | null>;
    isAndroidPlatform: import("vue").ComputedRef<boolean>;
    isIOSPlatform: import("vue").ComputedRef<boolean>;
    getBrowser: import("vue").ComputedRef<string | undefined>;
    setGamePage: (data: boolean) => void;
    setPlatform: (data: IPlatformState) => void;
}, "setGamePage" | "setPlatform">>;
