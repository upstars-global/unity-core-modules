import { CurrencyData } from "../models/cashbox";
import type { EnumContextFields, EnumFormFields, IPlayerFieldsInfo } from "../models/common";
import type { IStagByReferName } from "../models/configs";
import { Currencies } from "../models/enums/currencies";
import type { LimitsDepositConfigData } from "../models/limitsDepositConfig";
import type { IMainWidgetConfig, MainWidgetItem } from "../models/mainWidget";
import type { ICurrentIP } from "../services/api/DTO/current-ip";
import type { ICountries, ICryptoExchangeRates, ICurrencies, IProjectInfo } from "../services/api/DTO/info";
export interface ICommonStoreDefaultOptions {
    defaultCurrency: string;
    enableCurrencies: string[];
}
export declare const useCommon: import("pinia").StoreDefinition<"common", Pick<{
    isMobile: import("vue").ComputedRef<boolean | undefined>;
    setDefaultOptions: (defaultOptions: ICommonStoreDefaultOptions) => void;
    playerFieldsInfo: import("vue").Ref<IPlayerFieldsInfo | undefined, IPlayerFieldsInfo | undefined>;
    setPlayerFieldsInfo: (data: IPlayerFieldsInfo) => void;
    hasFieldsInContext: (context: EnumContextFields, field: EnumFormFields) => boolean | undefined;
    getFieldsType: (context: EnumContextFields, field: string) => import("..").IFieldConfig | undefined;
    stagsByReferName: import("vue").Ref<IStagByReferName | undefined, IStagByReferName | undefined>;
    setStagByReferName: (data: IStagByReferName) => void;
    currentIpInfo: import("vue").Ref<ICurrentIP | undefined, ICurrentIP | undefined>;
    countries: import("vue").Ref<{
        name: string;
        code: string;
        default_currency: Currencies;
    }[], ICountries[] | {
        name: string;
        code: string;
        default_currency: Currencies;
    }[]>;
    setCountries: (data: ICountries[]) => void;
    getCountries: import("vue").ComputedRef<{
        name: string;
        code: string;
        default_currency: Currencies;
    }[]>;
    setCurrentIpInfo: (currency: ICurrentIP) => void;
    currencies: import("vue").Ref<{
        code: Currencies;
        symbol: string;
        subunits_to_unit: number;
        fiat: boolean;
        default: boolean;
        subcurrencies: unknown[];
    }[], ICurrencies[] | {
        code: Currencies;
        symbol: string;
        subunits_to_unit: number;
        fiat: boolean;
        default: boolean;
        subcurrencies: unknown[];
    }[]>;
    setCurrencies: (data: ICurrencies[]) => void;
    enableCurrencies: import("vue").Ref<string[], string[]>;
    getAllCurrencies: import("vue").ComputedRef<ICurrencies[]>;
    isCryptoCurrency: (currency: Currencies) => boolean;
    getCurrencyFiat: import("vue").ComputedRef<Currencies[]>;
    getCurrencyCrypto: import("vue").ComputedRef<Currencies[]>;
    getDefaultCurrency: import("vue").ComputedRef<string>;
    setProjectInfo: (data: IProjectInfo) => void;
    infoProject: import("vue").Ref<IProjectInfo | undefined, IProjectInfo | undefined>;
    cryptoExchangeRates: import("vue").Ref<ICryptoExchangeRates | undefined, ICryptoExchangeRates | undefined>;
    setCryptoExchangeRates: (data: ICryptoExchangeRates) => void;
    excludedPromoStags: import("vue").Ref<string[], string[]>;
    setExcludedPromoStags: (data: string[]) => void;
    currencyConfig: import("vue").Ref<{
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
    } | null, CurrencyData | {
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
    } | null>;
    setCurrencyConfig: (data: CurrencyData) => void;
    limitsDepositConfig: import("vue").Ref<LimitsDepositConfigData | null, LimitsDepositConfigData | null>;
    setLimitsDepositConfig: (data: LimitsDepositConfigData) => void;
    widgetsConfig: import("vue").Ref<{
        name: string;
        image: string;
        type: import("..").Widgets;
        counter?: number | undefined;
        isNew?: boolean | undefined;
        frontend_identifier?: string | undefined;
        isActivePage?: boolean | undefined;
        hidden?: boolean | undefined;
    }[], MainWidgetItem[] | {
        name: string;
        image: string;
        type: import("..").Widgets;
        counter?: number | undefined;
        isNew?: boolean | undefined;
        frontend_identifier?: string | undefined;
        isActivePage?: boolean | undefined;
        hidden?: boolean | undefined;
    }[]>;
    setMainWidgetConfig: (data: MainWidgetItem[]) => void;
    mainWidgetConfig: import("vue").Ref<{
        preview?: string[] | undefined;
        widgets: {
            name: string;
            type: string;
            image: string;
            previewImage?: string | undefined;
            isNew?: boolean | undefined;
            hidden?: boolean | undefined;
        }[];
    } | null, IMainWidgetConfig | {
        preview?: string[] | undefined;
        widgets: {
            name: string;
            type: string;
            image: string;
            previewImage?: string | undefined;
            isNew?: boolean | undefined;
            hidden?: boolean | undefined;
        }[];
    } | null>;
    setMainWidgetFullConfig: (data: IMainWidgetConfig) => void;
}, "playerFieldsInfo" | "stagsByReferName" | "currentIpInfo" | "countries" | "currencies" | "enableCurrencies" | "infoProject" | "cryptoExchangeRates" | "excludedPromoStags" | "currencyConfig" | "limitsDepositConfig" | "widgetsConfig" | "mainWidgetConfig">, Pick<{
    isMobile: import("vue").ComputedRef<boolean | undefined>;
    setDefaultOptions: (defaultOptions: ICommonStoreDefaultOptions) => void;
    playerFieldsInfo: import("vue").Ref<IPlayerFieldsInfo | undefined, IPlayerFieldsInfo | undefined>;
    setPlayerFieldsInfo: (data: IPlayerFieldsInfo) => void;
    hasFieldsInContext: (context: EnumContextFields, field: EnumFormFields) => boolean | undefined;
    getFieldsType: (context: EnumContextFields, field: string) => import("..").IFieldConfig | undefined;
    stagsByReferName: import("vue").Ref<IStagByReferName | undefined, IStagByReferName | undefined>;
    setStagByReferName: (data: IStagByReferName) => void;
    currentIpInfo: import("vue").Ref<ICurrentIP | undefined, ICurrentIP | undefined>;
    countries: import("vue").Ref<{
        name: string;
        code: string;
        default_currency: Currencies;
    }[], ICountries[] | {
        name: string;
        code: string;
        default_currency: Currencies;
    }[]>;
    setCountries: (data: ICountries[]) => void;
    getCountries: import("vue").ComputedRef<{
        name: string;
        code: string;
        default_currency: Currencies;
    }[]>;
    setCurrentIpInfo: (currency: ICurrentIP) => void;
    currencies: import("vue").Ref<{
        code: Currencies;
        symbol: string;
        subunits_to_unit: number;
        fiat: boolean;
        default: boolean;
        subcurrencies: unknown[];
    }[], ICurrencies[] | {
        code: Currencies;
        symbol: string;
        subunits_to_unit: number;
        fiat: boolean;
        default: boolean;
        subcurrencies: unknown[];
    }[]>;
    setCurrencies: (data: ICurrencies[]) => void;
    enableCurrencies: import("vue").Ref<string[], string[]>;
    getAllCurrencies: import("vue").ComputedRef<ICurrencies[]>;
    isCryptoCurrency: (currency: Currencies) => boolean;
    getCurrencyFiat: import("vue").ComputedRef<Currencies[]>;
    getCurrencyCrypto: import("vue").ComputedRef<Currencies[]>;
    getDefaultCurrency: import("vue").ComputedRef<string>;
    setProjectInfo: (data: IProjectInfo) => void;
    infoProject: import("vue").Ref<IProjectInfo | undefined, IProjectInfo | undefined>;
    cryptoExchangeRates: import("vue").Ref<ICryptoExchangeRates | undefined, ICryptoExchangeRates | undefined>;
    setCryptoExchangeRates: (data: ICryptoExchangeRates) => void;
    excludedPromoStags: import("vue").Ref<string[], string[]>;
    setExcludedPromoStags: (data: string[]) => void;
    currencyConfig: import("vue").Ref<{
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
    } | null, CurrencyData | {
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
    } | null>;
    setCurrencyConfig: (data: CurrencyData) => void;
    limitsDepositConfig: import("vue").Ref<LimitsDepositConfigData | null, LimitsDepositConfigData | null>;
    setLimitsDepositConfig: (data: LimitsDepositConfigData) => void;
    widgetsConfig: import("vue").Ref<{
        name: string;
        image: string;
        type: import("..").Widgets;
        counter?: number | undefined;
        isNew?: boolean | undefined;
        frontend_identifier?: string | undefined;
        isActivePage?: boolean | undefined;
        hidden?: boolean | undefined;
    }[], MainWidgetItem[] | {
        name: string;
        image: string;
        type: import("..").Widgets;
        counter?: number | undefined;
        isNew?: boolean | undefined;
        frontend_identifier?: string | undefined;
        isActivePage?: boolean | undefined;
        hidden?: boolean | undefined;
    }[]>;
    setMainWidgetConfig: (data: MainWidgetItem[]) => void;
    mainWidgetConfig: import("vue").Ref<{
        preview?: string[] | undefined;
        widgets: {
            name: string;
            type: string;
            image: string;
            previewImage?: string | undefined;
            isNew?: boolean | undefined;
            hidden?: boolean | undefined;
        }[];
    } | null, IMainWidgetConfig | {
        preview?: string[] | undefined;
        widgets: {
            name: string;
            type: string;
            image: string;
            previewImage?: string | undefined;
            isNew?: boolean | undefined;
            hidden?: boolean | undefined;
        }[];
    } | null>;
    setMainWidgetFullConfig: (data: IMainWidgetConfig) => void;
}, "isMobile" | "getCountries" | "getAllCurrencies" | "getCurrencyFiat" | "getCurrencyCrypto" | "getDefaultCurrency">, Pick<{
    isMobile: import("vue").ComputedRef<boolean | undefined>;
    setDefaultOptions: (defaultOptions: ICommonStoreDefaultOptions) => void;
    playerFieldsInfo: import("vue").Ref<IPlayerFieldsInfo | undefined, IPlayerFieldsInfo | undefined>;
    setPlayerFieldsInfo: (data: IPlayerFieldsInfo) => void;
    hasFieldsInContext: (context: EnumContextFields, field: EnumFormFields) => boolean | undefined;
    getFieldsType: (context: EnumContextFields, field: string) => import("..").IFieldConfig | undefined;
    stagsByReferName: import("vue").Ref<IStagByReferName | undefined, IStagByReferName | undefined>;
    setStagByReferName: (data: IStagByReferName) => void;
    currentIpInfo: import("vue").Ref<ICurrentIP | undefined, ICurrentIP | undefined>;
    countries: import("vue").Ref<{
        name: string;
        code: string;
        default_currency: Currencies;
    }[], ICountries[] | {
        name: string;
        code: string;
        default_currency: Currencies;
    }[]>;
    setCountries: (data: ICountries[]) => void;
    getCountries: import("vue").ComputedRef<{
        name: string;
        code: string;
        default_currency: Currencies;
    }[]>;
    setCurrentIpInfo: (currency: ICurrentIP) => void;
    currencies: import("vue").Ref<{
        code: Currencies;
        symbol: string;
        subunits_to_unit: number;
        fiat: boolean;
        default: boolean;
        subcurrencies: unknown[];
    }[], ICurrencies[] | {
        code: Currencies;
        symbol: string;
        subunits_to_unit: number;
        fiat: boolean;
        default: boolean;
        subcurrencies: unknown[];
    }[]>;
    setCurrencies: (data: ICurrencies[]) => void;
    enableCurrencies: import("vue").Ref<string[], string[]>;
    getAllCurrencies: import("vue").ComputedRef<ICurrencies[]>;
    isCryptoCurrency: (currency: Currencies) => boolean;
    getCurrencyFiat: import("vue").ComputedRef<Currencies[]>;
    getCurrencyCrypto: import("vue").ComputedRef<Currencies[]>;
    getDefaultCurrency: import("vue").ComputedRef<string>;
    setProjectInfo: (data: IProjectInfo) => void;
    infoProject: import("vue").Ref<IProjectInfo | undefined, IProjectInfo | undefined>;
    cryptoExchangeRates: import("vue").Ref<ICryptoExchangeRates | undefined, ICryptoExchangeRates | undefined>;
    setCryptoExchangeRates: (data: ICryptoExchangeRates) => void;
    excludedPromoStags: import("vue").Ref<string[], string[]>;
    setExcludedPromoStags: (data: string[]) => void;
    currencyConfig: import("vue").Ref<{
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
    } | null, CurrencyData | {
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
    } | null>;
    setCurrencyConfig: (data: CurrencyData) => void;
    limitsDepositConfig: import("vue").Ref<LimitsDepositConfigData | null, LimitsDepositConfigData | null>;
    setLimitsDepositConfig: (data: LimitsDepositConfigData) => void;
    widgetsConfig: import("vue").Ref<{
        name: string;
        image: string;
        type: import("..").Widgets;
        counter?: number | undefined;
        isNew?: boolean | undefined;
        frontend_identifier?: string | undefined;
        isActivePage?: boolean | undefined;
        hidden?: boolean | undefined;
    }[], MainWidgetItem[] | {
        name: string;
        image: string;
        type: import("..").Widgets;
        counter?: number | undefined;
        isNew?: boolean | undefined;
        frontend_identifier?: string | undefined;
        isActivePage?: boolean | undefined;
        hidden?: boolean | undefined;
    }[]>;
    setMainWidgetConfig: (data: MainWidgetItem[]) => void;
    mainWidgetConfig: import("vue").Ref<{
        preview?: string[] | undefined;
        widgets: {
            name: string;
            type: string;
            image: string;
            previewImage?: string | undefined;
            isNew?: boolean | undefined;
            hidden?: boolean | undefined;
        }[];
    } | null, IMainWidgetConfig | {
        preview?: string[] | undefined;
        widgets: {
            name: string;
            type: string;
            image: string;
            previewImage?: string | undefined;
            isNew?: boolean | undefined;
            hidden?: boolean | undefined;
        }[];
    } | null>;
    setMainWidgetFullConfig: (data: IMainWidgetConfig) => void;
}, "setDefaultOptions" | "setPlayerFieldsInfo" | "hasFieldsInContext" | "getFieldsType" | "setStagByReferName" | "setCountries" | "setCurrentIpInfo" | "setCurrencies" | "isCryptoCurrency" | "setProjectInfo" | "setCryptoExchangeRates" | "setExcludedPromoStags" | "setCurrencyConfig" | "setLimitsDepositConfig" | "setMainWidgetConfig" | "setMainWidgetFullConfig">>;
