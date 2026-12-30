import type { PWAEvent } from "./api/DTO/PWAEvent";
export declare function loadCurrentIP(): Promise<void>;
export declare function checkIsNativePWA(): boolean;
export declare function subscribeToStandaloneMQL(): Promise<void>;
export declare function sendPWAEvent(event: PWAEvent): Promise<void>;
export declare function loadStagByReferName(): Promise<import("..").IStagByReferName | undefined>;
export declare function loadCountries({ reload }?: {
    reload: boolean;
}): Promise<{
    name: string;
    code: string;
    default_currency: import("..").Currencies;
}[] | undefined>;
export declare function loadCurrencies(): Promise<void>;
export declare function loadProjectInfo(): Promise<void>;
export declare function loadCryptoExchangeRates(): Promise<void>;
