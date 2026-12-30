import type { UnityConfig } from "../../src/core/types";

type UnityConfigOverrides = Partial<Omit<UnityConfig, "featureFlags">> & {
    featureFlags?: UnityConfig["featureFlags"];
};

const MAIN_CATEGORIES = [
    "top", "new", "recommended", "bonus-buy", "table", "lottery", "crash-win", "poker-craps", "sport", "fishing",
];

const STATE_POSTS_CA_START: Record<string, string> = {
    A: "Newfoundland and Labrador",
    B: "Nova Scotia",
    C: "Prince Edward Island",
    E: "New Brunswick",
    G: "Quebec",
    H: "Quebec",
    J: "Quebec",
    K: "Ontario",
    L: "Ontario",
    M: "Ontario",
    N: "Ontario",
    P: "Ontario",
    R: "Manitoba",
    S: "Saskatchewan",
    T: "Alberta",
    V: "British Columbia",
    X: "Northwest Territories",
    Y: "Yukon Territory",
};

/**
 * Test config with the same values as the theme mocks the tests used before the registry.
 * Kept inline on purpose: tests mock `@theme/*` modules partially, and the config must not depend on them.
 */
export function createTestUnityConfig(overrides: UnityConfigOverrides = {}): UnityConfig {
    return {
        disabledCurrencies: [],
        referralStag: undefined,
        locales: {
            locales: { ENGLISH: "en", IRELAND: "en-IE" },
            availableLocales: { "en": true, "en-IE": true },
            mainLocalesAndDomains: {},
            countryByHost: { "example.com": "GB", "local.example.com": "GB" },
            defaultLocaleByCountry: { default: "en", GB: "en" },
            defaultCountry: "GB",
            cookieByLocale: { "en": "ImVuIg==XXX", "en-IE": "ImVuLUlFIg==XXX" },
        },
        stag: {
            referrers: { GOOGLE: "google", BING: "bing", YAHOO: "yahoo", AI: "ai" },
            affbIdKey: "affb_id",
            affbIdCookie: "",
            affbIdDefault: "111",
            affbIdNewPartners: "",
            defaultStagsCountryRefer: {
                CA: { google: "google_111111", bing: "bing_111111", yahoo: "yahoo_111111", ai: "ai_111111" },
                others: { google: "google_222222", bing: "bing_222222", yahoo: "yahoo_222222", ai: "ai_222222" },
            },
            welcomePackStagIds: { 111: true },
        },
        app: {
            project: "alpa",
            theme: "theme-light",
            currencyDefault: "EUR",
            enableCurrencies: [
                "GBP", "AUD", "CAD", "NZD", "EUR", "USD", "JPY", "NOK", "BRL", "BTC", "ETH", "BCH", "LTC", "DOG", "USDT",
            ],
            idlePageTitle: { enabled: true, idleStartDelay: 0, changeDelay: 2000 },
            freshChat: { token: "111", widgetUuid: "222" },
        },
        games: {
            specialProviderName: "softswiss",
            defaultMenuCategories: {
                MAIN_PAGE_CATEGORIES: [ ...MAIN_CATEGORIES, "all" ],
                POKIES_PAGE_CATEGORIES: MAIN_CATEGORIES,
                LIVE_PAGE_CATEGORIES: [ "blackjack", "roulette", "baccarat", "poker" ],
                CATEGORY_PAGE_CATEGORIES: [ ...MAIN_CATEGORIES, "all" ],
                FAVORITE_PAGE_CATEGORIES: [ ...MAIN_CATEGORIES, "all" ],
                PRODUCER_PAGE_CATEGORIES: MAIN_CATEGORIES,
            },
            cdnImageBasePath: "/some-bucket/i/s3/",
        },
        cms: {
            metaDataSSR: () => undefined,
        },
        user: {
            getStateByCountry: (country, postCode) => {
                return country === "CA" ? STATE_POSTS_CA_START[postCode[0].toUpperCase()] : null;
            },
        },
        achievements: {
            idEmailConfirm: 1,
            idEmailConfirmAndMore: 2,
            idExchangeCoin: 3,
            idCompointChange: 4,
            idDepPs: 5,
            idDepCount: 6,
            idsAll: {
                EMAIL_CONFIRM: [ 1 ],
                EMAIL_CONFIRM_AND_MORE: [ 2 ],
                RECEIVE_PROMOS: [],
                DEP_PS: [ 5 ],
                DEP_COUNT: [ 6 ],
            },
        },
        banners: {
            shouldDisplayRegistrationBanner: () => () => true,
        },
        cashbox: {
            srcPaymentImage: (method) => ({ ...method, image: "" }),
            hideSofortGroupId: 631,
        },
        compPoints: {
            coinShopPageSlug: "coin-shop",
        },
        customerIO: {
            siteId: "some-site-id",
            organizationId: "",
            productId: "product",
        },
        gifts: {
            excludeNotificationTitles: [],
        },
        quest: {
            getQuestConfig: () => ({ mockLevels: {} }),
        },
        userStatuses: {
            statusLabels: { 1: "PLATINUM", 2: "STAR", 3: "BRONZE", 4: "SILVER", 5: "GOLD", 6: "TEST" },
            ironStatus: "vip_level_1",
            enabledNoticesGroupIds: [],
            allLevels: [],
            testGroupId: 11,
            vipClubStatuses: { 1: "Bronze", 2: "Silver", 3: "Gold", 4: "Platinum", 5: "Diamond" },
            backofficeProfileLink: "https://backoffice.example/players/",
            vipGroups: [],
            diamondGroup: 5,
        },
        levels: {
            mapLevelItem: (level) => ({
                id: String(level.id),
                name: level.name,
                status: level.status,
                levelNumber: Number(String(level.id).split("_").pop()),
                min: 0,
                max: 0,
                image: "",
            }),
        },
        notices: {
            eventsHandlers: {},
        },
        logo: {
            full: "default-logo.svg",
            mobile: "default-logo-mob.svg",
        },
        i18n: {
            t: (key: string) => key,
        },
        ...overrides,
        featureFlags: {
            enableConpoints: true,
            enableAllProviders: true,
            enableMysticJackpots: false,
            ...overrides.featureFlags,
        },
    };
}
