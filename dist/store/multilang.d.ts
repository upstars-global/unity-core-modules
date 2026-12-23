import type { LocaleName, Locales } from "../services/api/DTO/multilang";
export interface IDefaultLocaleByCountry {
    [key: string]: string;
    default: string;
}
export interface IMultilangDefaultParams {
    defaultCountry: string;
    defaultLocaleByCountry: IDefaultLocaleByCountry;
}
export declare const useMultilangStore: import("pinia").StoreDefinition<"multilang", Pick<{
    locales: import("vue").Ref<{
        code: string;
        name: LocaleName;
        name_in_locale: string;
        default: boolean;
    }[], Locales | {
        code: string;
        name: LocaleName;
        name_in_locale: string;
        default: boolean;
    }[]>;
    geo: import("vue").Ref<string, string>;
    locale: import("vue").Ref<string, string>;
    country: import("vue").Ref<string, string>;
    getDefaultLang: import("vue").ComputedRef<string>;
    getUserLocale: import("vue").ComputedRef<string>;
    getUserGeo: import("vue").ComputedRef<string>;
    setDefaultParams: (data: IMultilangDefaultParams) => void;
    setLocale: (localeName: LocaleName) => void;
    setLocales: (data: Locales) => void;
}, "locales" | "country" | "locale" | "geo">, Pick<{
    locales: import("vue").Ref<{
        code: string;
        name: LocaleName;
        name_in_locale: string;
        default: boolean;
    }[], Locales | {
        code: string;
        name: LocaleName;
        name_in_locale: string;
        default: boolean;
    }[]>;
    geo: import("vue").Ref<string, string>;
    locale: import("vue").Ref<string, string>;
    country: import("vue").Ref<string, string>;
    getDefaultLang: import("vue").ComputedRef<string>;
    getUserLocale: import("vue").ComputedRef<string>;
    getUserGeo: import("vue").ComputedRef<string>;
    setDefaultParams: (data: IMultilangDefaultParams) => void;
    setLocale: (localeName: LocaleName) => void;
    setLocales: (data: Locales) => void;
}, "getDefaultLang" | "getUserLocale" | "getUserGeo">, Pick<{
    locales: import("vue").Ref<{
        code: string;
        name: LocaleName;
        name_in_locale: string;
        default: boolean;
    }[], Locales | {
        code: string;
        name: LocaleName;
        name_in_locale: string;
        default: boolean;
    }[]>;
    geo: import("vue").Ref<string, string>;
    locale: import("vue").Ref<string, string>;
    country: import("vue").Ref<string, string>;
    getDefaultLang: import("vue").ComputedRef<string>;
    getUserLocale: import("vue").ComputedRef<string>;
    getUserGeo: import("vue").ComputedRef<string>;
    setDefaultParams: (data: IMultilangDefaultParams) => void;
    setLocale: (localeName: LocaleName) => void;
    setLocales: (data: Locales) => void;
}, "setDefaultParams" | "setLocale" | "setLocales">>;
