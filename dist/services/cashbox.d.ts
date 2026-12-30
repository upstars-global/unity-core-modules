import { Currencies } from "../models/enums/currencies";
export declare function useCashBoxService(): {
    loadPlayerPaymentsHistory: (payload?: {
        type?: string;
        page?: number;
        pageSize?: number;
    }) => Promise<{
        hasMore: boolean;
    }>;
    removeWithdrawRequestById: (id: number) => Promise<void>;
    getPaymentsApiMethods: (currencyCode: Currencies, counter?: number) => Promise<import("..").IPaymentsMethod[][]>;
    loadPaymentMethods: ({ reload }?: {
        reload: boolean;
    }) => Promise<void>;
    loadCashboxPresets: () => Promise<void>;
    loadManageWithdrawConfig: () => Promise<void>;
};
