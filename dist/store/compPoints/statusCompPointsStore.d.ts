import type { ICompPoints, IExchangeMoneyRate, IRate } from "../../services/api/DTO/compPoints";
export declare const useStatusCompPointsStore: import("pinia").StoreDefinition<"statusCompPointsStore", Pick<{
    getUserCompPoints: import("vue").ComputedRef<number | undefined>;
    getCompPointsRate: import("vue").ComputedRef<Record<string, unknown> | IRate>;
    getChargeableBalance: import("vue").ComputedRef<number>;
    updateCompPoints: (data: ICompPoints) => void;
    getCompPoints: import("vue").ComputedRef<{
        chargeable: {
            points: number;
        };
        persistent: {
            points: number;
        };
    } | null>;
    setRatesMoney: (rates: IExchangeMoneyRate[]) => void;
    getStatusBalance: import("vue").ComputedRef<number>;
    clearState: () => void;
}, never>, Pick<{
    getUserCompPoints: import("vue").ComputedRef<number | undefined>;
    getCompPointsRate: import("vue").ComputedRef<Record<string, unknown> | IRate>;
    getChargeableBalance: import("vue").ComputedRef<number>;
    updateCompPoints: (data: ICompPoints) => void;
    getCompPoints: import("vue").ComputedRef<{
        chargeable: {
            points: number;
        };
        persistent: {
            points: number;
        };
    } | null>;
    setRatesMoney: (rates: IExchangeMoneyRate[]) => void;
    getStatusBalance: import("vue").ComputedRef<number>;
    clearState: () => void;
}, "getUserCompPoints" | "getCompPointsRate" | "getChargeableBalance" | "getCompPoints" | "getStatusBalance">, Pick<{
    getUserCompPoints: import("vue").ComputedRef<number | undefined>;
    getCompPointsRate: import("vue").ComputedRef<Record<string, unknown> | IRate>;
    getChargeableBalance: import("vue").ComputedRef<number>;
    updateCompPoints: (data: ICompPoints) => void;
    getCompPoints: import("vue").ComputedRef<{
        chargeable: {
            points: number;
        };
        persistent: {
            points: number;
        };
    } | null>;
    setRatesMoney: (rates: IExchangeMoneyRate[]) => void;
    getStatusBalance: import("vue").ComputedRef<number>;
    clearState: () => void;
}, "clearState" | "updateCompPoints" | "setRatesMoney">>;
