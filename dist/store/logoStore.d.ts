import { ILogoConfig } from "../services/api/DTO/logo";
export declare const useLogoStore: import("pinia").StoreDefinition<"logoStore", Pick<{
    getLogoSrc: import("vue").ComputedRef<string>;
    logoConfig: import("vue").Ref<ILogoConfig | undefined, ILogoConfig | undefined>;
    getMobileLogoSrc: import("vue").ComputedRef<string>;
    getFullLogoSrc: import("vue").ComputedRef<string>;
    setLogoConfig: (config: ILogoConfig) => void;
}, "logoConfig">, Pick<{
    getLogoSrc: import("vue").ComputedRef<string>;
    logoConfig: import("vue").Ref<ILogoConfig | undefined, ILogoConfig | undefined>;
    getMobileLogoSrc: import("vue").ComputedRef<string>;
    getFullLogoSrc: import("vue").ComputedRef<string>;
    setLogoConfig: (config: ILogoConfig) => void;
}, "getLogoSrc" | "getMobileLogoSrc" | "getFullLogoSrc">, Pick<{
    getLogoSrc: import("vue").ComputedRef<string>;
    logoConfig: import("vue").Ref<ILogoConfig | undefined, ILogoConfig | undefined>;
    getMobileLogoSrc: import("vue").ComputedRef<string>;
    getFullLogoSrc: import("vue").ComputedRef<string>;
    setLogoConfig: (config: ILogoConfig) => void;
}, "setLogoConfig">>;
