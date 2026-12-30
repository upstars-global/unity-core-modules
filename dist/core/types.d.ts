import type { Component } from "vue";
import type { IBannerConfig } from "../models/banners";
import type { Currencies } from "../models/enums/currencies";
import type { ILevel } from "../models/levels";
import type { UserGroup } from "../models/user";
import type { INotification } from "../models/WSnotices";
import type { IStatuses } from "../services/api/DTO/statuses";
export type StringDictionary = Record<string, string>;
export interface UnityLocalesConfig {
    /** LOCALES: locale codes used in URLs */
    locales: StringDictionary;
    /** AVAILABLE_LOCALES: locales enabled for the project */
    availableLocales: Record<string, boolean>;
    /** MAIN_LOCALES_AND_DOMAINS: hreflang domains, if the project has them */
    mainLocalesAndDomains?: StringDictionary;
    countryByHost: StringDictionary;
    defaultLocaleByCountry: StringDictionary & {
        default: string;
    };
    defaultCountry: string;
    /** COOKIE_BY_LOCALE: signed `locale` cookie for SSR requests to the API */
    cookieByLocale: StringDictionary;
}
export interface UnityStagConfig {
    /** REFERRER: search engines and AI referrers, `AI` key is required */
    referrers: StringDictionary & {
        AI: string;
    };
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
    /** cdnImageBasePath: prefix of game and category images */
    cdnImageBasePath: string;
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
export interface UnityAchievementsConfig {
    /** ACHIEV_ID_COMPOINT_CHANGE */
    idCompointChange: number;
    /** ACHIEV_ID_DEP_COUNT */
    idDepCount: number;
    /** ACHIEV_ID_DEP_PS */
    idDepPs: number;
    /** ACHIEV_ID_EMAIL_CONFIRM */
    idEmailConfirm: number;
    /** ACHIEV_ID_EMAIL_CONFIRM_AND_MORE */
    idEmailConfirmAndMore: number;
    /** ACHIEV_ID_EXCHANGE_COIN, `null` when the project has none */
    idExchangeCoin: number | null;
    /** ACHIEV_IDS_ALL */
    idsAll: {
        EMAIL_CONFIRM: number[];
        EMAIL_CONFIRM_AND_MORE: number[];
        RECEIVE_PROMOS: number[];
        DEP_PS: number[];
        DEP_COUNT: number[];
    };
}
export interface UnityRegistrationBannerOptions {
    userIsLogged: boolean;
    isCryptoUserCurrency: boolean;
    isCryptoDomain: boolean;
}
export interface UnityBannersConfig {
    /** shouldDisplayRegistrationBanner: filter for registration banners by user state */
    shouldDisplayRegistrationBanner: (options: UnityRegistrationBannerOptions) => (banner: IBannerConfig) => boolean;
}
export interface UnityCashboxConfig {
    /** srcPaymentImage: adds the logo URL to a payment method */
    srcPaymentImage: <T extends object>(method: T) => T & {
        image: string;
    };
    /** GROUP_HIDE_SOFORT: user group that does not see sofort */
    hideSofortGroupId: number;
}
export interface UnityCompPointsConfig {
    /** CoinShopPageSlug: CMS page of the coin shop */
    coinShopPageSlug: string;
}
export interface UnityCustomerIOConfig {
    /** YOUR_SITE_ID */
    siteId: string;
    /** ORGANIZATION_ID */
    organizationId: string;
    /** PRODUCT_ID: prefix of the customer id */
    productId: string;
}
export interface UnityGiftsConfig {
    /** excludeNotificationTitles: gift notifications with these titles are not shown */
    excludeNotificationTitles: string[];
}
export interface UnityQuestConfig {
    /** default export of config/quest: levels of a quest by its size, `bets` by currency in each level */
    getQuestConfig: (questSize: string) => {
        mockLevels: Record<string, unknown>;
    };
}
export interface UnityUserStatusesConfig {
    /** USER_STATUSES: group id → label in the support chat */
    statusLabels: Record<string, string>;
    /** IRON_STATUS: VIP group that does not count as VIP */
    ironStatus: string | number;
    /** ENABLED_NOTICES_USER_GROUP_IDS */
    enabledNoticesGroupIds: number[];
    /** ALL_LEVELS: level groups, the first one the user has is the current level */
    allLevels: Array<string | number>;
    /** TEST_GROUP_ID */
    testGroupId: number;
    /** VIP_CLUB_STATUSES: VIP group → club name */
    vipClubStatuses: Record<string, string>;
    /** linkProfile: back office player URL, the user id is appended */
    backofficeProfileLink: string;
    /** VIP groups (VIP_LEVELS / VIP_STATUSES), the first one the user has is the VIP group */
    vipGroups: UserGroup[];
    /** VIP group of the diamond club */
    diamondGroup: UserGroup;
}
export interface UnityLevelsConfig {
    /** mapLevelItem from helpers/lootBoxes: level group from the API → level of the project */
    mapLevelItem: (level: IStatuses) => ILevel;
}
export type UnityNotificationHandler = (notice: INotification) => unknown;
export interface UnityNoticesConfig {
    /** eventsHandlers from helpers/generateNotifications: notification type → view model */
    eventsHandlers: Partial<Record<string, UnityNotificationHandler>>;
}
export interface UnityLogoConfig {
    /** theme images/BrandImages/logo.svg: logo when CMS has none */
    full: string;
    /** theme images/BrandImages/logo-mob.svg: mobile logo when CMS has none */
    mobile: string;
}
export interface UnityI18nConfig {
    /** translation outside components, e.g. `(i18n.instance || i18n.init()).t` */
    t: (key: string) => string;
}
/**
 * Project configuration, split into slices by domain.
 * Each slice is read on its own with `getUnityConfig(slice)`.
 * Optional slices have library defaults (see `UNITY_CONFIG_DEFAULTS`).
 */
export interface UnityConfig {
    /** project feature flags; values may be nested objects (king) */
    featureFlags: Record<string, unknown>;
    disabledCurrencies?: Currencies[];
    referralStag?: string;
    locales: UnityLocalesConfig;
    stag: UnityStagConfig;
    app: UnityAppConfig;
    games: UnityGamesConfig;
    cms: UnityCmsConfig;
    user: UnityUserConfig;
    achievements: UnityAchievementsConfig;
    banners: UnityBannersConfig;
    cashbox: UnityCashboxConfig;
    compPoints: UnityCompPointsConfig;
    customerIO: UnityCustomerIOConfig;
    gifts: UnityGiftsConfig;
    quest: UnityQuestConfig;
    userStatuses: UnityUserStatusesConfig;
    levels: UnityLevelsConfig;
    notices: UnityNoticesConfig;
    logo: UnityLogoConfig;
    i18n: UnityI18nConfig;
}
export interface UnityToastOptions {
    text: string;
    type: string;
    image?: string;
    id?: number | string;
}
export interface UnityModalOptions {
    name: string;
    component: Component;
    mobileFriendly?: boolean;
    blockCloseOverlay?: boolean;
    fullScreenMobile?: boolean;
    props?: Record<string, unknown>;
}
/**
 * Project implementations the library needs but must not import directly.
 * Loaded lazily on first use with `getUnityAdapter(name)`; a project may extend it with module augmentation.
 */
export interface UnityAdapters {
    /** plugins/Toast */
    toast: {
        show: (options: UnityToastOptions) => void;
    };
    /** plugins/Modal */
    modal: {
        show: (options: UnityModalOptions) => void;
    };
    /** modules/Popups/SupportPopup/SupportPopup.vue: popup to accept the terms */
    supportPopup: Component;
}
export type UnityAdapterLoader<T> = () => T | Promise<T>;
export type UnityAdapterLoaders = {
    [K in keyof UnityAdapters]: UnityAdapterLoader<UnityAdapters[K]>;
};
export interface UnityCoreOptions {
    config: UnityConfig;
    adapters?: Partial<UnityAdapterLoaders>;
}
