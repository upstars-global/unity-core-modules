export declare function loadExcludedPromoStags(): Promise<string[] | undefined>;
export declare function loadCurrencyConfig(): Promise<{
    [x: string]: {
        EUR?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        GBP?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        USD?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        CAD?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        AUD?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        NOK?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        NZD?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        JPY?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        BRL?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        BTC?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        BCH?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        ETH?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        LTC?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        DOG?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
        USDT?: {
            defaultAmount?: number | undefined;
            rounding?: number | undefined;
            steps?: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[] | undefined;
        } | undefined;
    };
    default: {
        EUR?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        GBP?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        USD?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        CAD?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        AUD?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        NOK?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        NZD?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        JPY?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        BRL?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        BTC?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        BCH?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        ETH?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        LTC?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        DOG?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
        USDT?: {
            defaultAmount: number;
            rounding: number;
            steps: {
                min: number;
                max: number | "Infinity";
                step: number;
            }[];
        } | undefined;
    };
} | null | undefined>;
export declare function loadLimitsDepositConfig(): Promise<import("..").LimitsDepositConfigData | null | undefined>;
export declare function loadMainWidgetConfig(): Promise<{
    name: string;
    image: string;
    type: import("..").Widgets;
    counter?: number | undefined;
    isNew?: boolean | undefined;
    frontend_identifier?: string | undefined;
    isActivePage?: boolean | undefined;
    hidden?: boolean | undefined;
}[] | undefined>;
export declare function loadBettingConfig(): Promise<import("..").IBettingConfig | null | undefined>;
export declare function loadVipProgramConfig(): Promise<import("..").IVipProgramConfig | null | undefined>;
export declare function loadWelcomeOfferConfig(): Promise<void>;
export declare function loadSearchMetaTagsConfig(): Promise<void>;
export declare function loadReferralProgramConfig(): Promise<{
    bonusAmount?: Record<string, number> | undefined;
    minDeposit?: Record<string, number> | undefined;
} | null | undefined>;
