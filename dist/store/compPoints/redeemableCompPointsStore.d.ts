import { type IRedeemableCards } from "../../services/api/DTO/compPoints";
export declare function checkHasAvailableCards(list: IRedeemableCards[] | undefined, isLogged: boolean, balance: number, currency: string): boolean;
export declare const useRedeemableCompPointsStore: import("pinia").StoreDefinition<"redeemableCompPointsStore", Pick<{
    rates: import("vue").Ref<Record<string, IRedeemableCards[]>, Record<string, IRedeemableCards[]>>;
    getRates: import("vue").ComputedRef<any>;
    setRates: (ratesData: Record<string, IRedeemableCards[]>) => void;
    getTabsAvailable: import("vue").ComputedRef<Record<string, boolean>>;
    getViewImages: import("vue").ComputedRef<any>;
    getPromos: import("vue").ComputedRef<any>;
    getGameTitles: import("vue").ComputedRef<any>;
    getMaxWin: import("vue").ComputedRef<string>;
    getFreeSpinsWager: import("vue").ComputedRef<any>;
    getSpinRate: import("vue").ComputedRef<any>;
    getMockCards: import("vue").ComputedRef<any>;
}, "rates">, Pick<{
    rates: import("vue").Ref<Record<string, IRedeemableCards[]>, Record<string, IRedeemableCards[]>>;
    getRates: import("vue").ComputedRef<any>;
    setRates: (ratesData: Record<string, IRedeemableCards[]>) => void;
    getTabsAvailable: import("vue").ComputedRef<Record<string, boolean>>;
    getViewImages: import("vue").ComputedRef<any>;
    getPromos: import("vue").ComputedRef<any>;
    getGameTitles: import("vue").ComputedRef<any>;
    getMaxWin: import("vue").ComputedRef<string>;
    getFreeSpinsWager: import("vue").ComputedRef<any>;
    getSpinRate: import("vue").ComputedRef<any>;
    getMockCards: import("vue").ComputedRef<any>;
}, "getRates" | "getTabsAvailable" | "getViewImages" | "getPromos" | "getGameTitles" | "getMaxWin" | "getFreeSpinsWager" | "getSpinRate" | "getMockCards">, Pick<{
    rates: import("vue").Ref<Record<string, IRedeemableCards[]>, Record<string, IRedeemableCards[]>>;
    getRates: import("vue").ComputedRef<any>;
    setRates: (ratesData: Record<string, IRedeemableCards[]>) => void;
    getTabsAvailable: import("vue").ComputedRef<Record<string, boolean>>;
    getViewImages: import("vue").ComputedRef<any>;
    getPromos: import("vue").ComputedRef<any>;
    getGameTitles: import("vue").ComputedRef<any>;
    getMaxWin: import("vue").ComputedRef<string>;
    getFreeSpinsWager: import("vue").ComputedRef<any>;
    getSpinRate: import("vue").ComputedRef<any>;
    getMockCards: import("vue").ComputedRef<any>;
}, "setRates">>;
