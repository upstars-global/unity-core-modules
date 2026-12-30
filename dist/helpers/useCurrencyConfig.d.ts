import type { CurrencyConfig, Step } from "../models/cashbox";
export declare function useCurrencyConfig(): {
    increaseAmount: (amount: number, steps: Step[], precision?: number) => number;
    decreaseAmount: (amount: number, steps: Step[], precision?: number) => number;
    userCurrencyConfig: import("vue").ComputedRef<CurrencyConfig | null>;
};
