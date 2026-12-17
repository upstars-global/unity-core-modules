import type { Currencies } from "../models/enums/currencies";

export type StringDictionary = Record<string, string>;

export interface UnityLocalesConfig {
    /** LOCALES: locale codes used in URLs */
    locales: StringDictionary;
    /** AVAILABLE_LOCALES: locales enabled for the project */
    availableLocales: Record<string, boolean>;
    /** MAIN_LOCALES_AND_DOMAINS: hreflang domains, if the project has them */
    mainLocalesAndDomains?: StringDictionary;
    countryByHost: StringDictionary;
    defaultLocaleByCountry: StringDictionary & { default: string };
    defaultCountry: string;
    /** COOKIE_BY_LOCALE: signed `locale` cookie for SSR requests to the API */
    cookieByLocale: StringDictionary;
}

export interface UnityStagConfig {
    /** REFERRER: search engines and AI referrers, `AI` key is required */
    referrers: StringDictionary & { AI: string };
    /** empty string turns the affb_id flow off */
    affbIdKey: string;
    affbIdCookie: string;
    affbIdDefault: string;
    affbIdNewPartners: string;
    /** DEFAULT_STAGS_COUNTRY_REFER: country → referrer → stag, `null` when the project has none */
    defaultStagsCountryRefer: Record<string, StringDictionary> | null;
    /** WELCOME_PACK_STAG_ID */
    welcomePackStagIds: Record<string, boolean>;
}

export interface UnityAppConfig {
    /** project name, used in FreshChat external ids */
    project: string;
    /** config.theme */
    theme: string;
    /** config.currencyDefault */
    currencyDefault: string;
    /** ENABLE_CURRENCIES */
    enableCurrencies: string[];
    idlePageTitle: {
        enabled: boolean;
        changeDelay: number;
        idleStartDelay: number;
    };
    freshChat: {
        token: string;
        widgetUuid: string;
    };
}

export interface UnityGamesConfig {
    /** SPECIAL_GAME_PROVIDER_NAME: provider slug shown as bgaming */
    specialProviderName: string;
    /** CONFIG_DEFAULT_COLLECTIONS_MENU_SLUGS */
    defaultMenuCategories: Record<string, string[]>;
}

export interface UnityMetaFallback {
    title?: string;
    description?: string;
    content?: string;
}

export interface UnityCmsConfig {
    /** metaDataSSR: fallback meta for a locale when CMS has none */
    metaDataSSR: (locale: string) => UnityMetaFallback | undefined;
}

export interface UnityUserConfig {
    /** getStateByCounty: state for the profile form by country and post code */
    getStateByCountry: (country: string, postCode: string) => unknown;
}

/**
 * Project configuration, split into slices by domain.
 * Each slice is read on its own with `getUnityConfig(slice)`.
 * Optional slices have library defaults (see `UNITY_CONFIG_DEFAULTS`).
 */
export interface UnityConfig {
    featureFlags: Record<string, boolean>;
    disabledCurrencies?: Currencies[];
    referralStag?: string;
    locales: UnityLocalesConfig;
    stag: UnityStagConfig;
    app: UnityAppConfig;
    games: UnityGamesConfig;
    cms: UnityCmsConfig;
    user: UnityUserConfig;
}

/**
 * Project implementations the library needs but must not import directly
 * (popups, toasts, notifications, etc.). Filled in by the next stages of the
 * refactoring; a project may also extend it with module augmentation.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- extended by later stages and augmentation
export interface UnityAdapters {}

export type UnityAdapterLoader<T> = () => T | Promise<T>;

export type UnityAdapterLoaders = {
    [K in keyof UnityAdapters]: UnityAdapterLoader<UnityAdapters[K]>;
};

export interface UnityCoreOptions {
    config: UnityConfig;
    adapters?: Partial<UnityAdapterLoaders>;
}
