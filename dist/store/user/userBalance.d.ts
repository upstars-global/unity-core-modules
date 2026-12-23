import type { IUserAccount } from "../../services/api/DTO/playerDTO";
export declare const useUserBalance: import("pinia").StoreDefinition<"userBalance", Pick<{
    clearState: () => void;
    userCurrency: import("vue").ComputedRef<string>;
    balance: import("vue").Ref<{
        available_to_bet_with_locked_cent: number;
        hidden_at: string | null;
        deposit_available: boolean;
        selected_lottery_id: number;
        active: boolean;
        currency: import("../..").Currencies;
        amount_cents: number;
        available_to_cashout_cents: number;
    }[], IUserAccount[] | {
        available_to_bet_with_locked_cent: number;
        hidden_at: string | null;
        deposit_available: boolean;
        selected_lottery_id: number;
        active: boolean;
        currency: import("../..").Currencies;
        amount_cents: number;
        available_to_cashout_cents: number;
    }[]>;
    userWallets: import("vue").ComputedRef<IUserAccount[]>;
    updateUserBalance: ({ data }: {
        data: any;
    }) => void;
    getUserCashoutBalance: import("vue").ComputedRef<number>;
    getUserRealBalanceNormalise: import("vue").ComputedRef<string>;
    getUserBonusBalance: import("vue").ComputedRef<number>;
    getUserBonusBalanceNormalize: import("vue").ComputedRef<string>;
    getUserCommonBalance: import("vue").ComputedRef<number>;
    getUserCommonBalanceNormalize: import("vue").ComputedRef<string>;
    hasUserFatWallets: import("vue").ComputedRef<boolean>;
    getUserTotalWagering: import("vue").ComputedRef<number>;
    getUserWager: import("vue").ComputedRef<number>;
    percentageWagering: import("vue").ComputedRef<number>;
    wageredNormalise: import("vue").ComputedRef<string>;
    totalWageringNormalise: import("vue").ComputedRef<string>;
    getCurrencies: import("vue").ComputedRef<import("../..").Currencies[]>;
    setUserBalance: (data: IUserAccount[]) => void;
}, "balance">, Pick<{
    clearState: () => void;
    userCurrency: import("vue").ComputedRef<string>;
    balance: import("vue").Ref<{
        available_to_bet_with_locked_cent: number;
        hidden_at: string | null;
        deposit_available: boolean;
        selected_lottery_id: number;
        active: boolean;
        currency: import("../..").Currencies;
        amount_cents: number;
        available_to_cashout_cents: number;
    }[], IUserAccount[] | {
        available_to_bet_with_locked_cent: number;
        hidden_at: string | null;
        deposit_available: boolean;
        selected_lottery_id: number;
        active: boolean;
        currency: import("../..").Currencies;
        amount_cents: number;
        available_to_cashout_cents: number;
    }[]>;
    userWallets: import("vue").ComputedRef<IUserAccount[]>;
    updateUserBalance: ({ data }: {
        data: any;
    }) => void;
    getUserCashoutBalance: import("vue").ComputedRef<number>;
    getUserRealBalanceNormalise: import("vue").ComputedRef<string>;
    getUserBonusBalance: import("vue").ComputedRef<number>;
    getUserBonusBalanceNormalize: import("vue").ComputedRef<string>;
    getUserCommonBalance: import("vue").ComputedRef<number>;
    getUserCommonBalanceNormalize: import("vue").ComputedRef<string>;
    hasUserFatWallets: import("vue").ComputedRef<boolean>;
    getUserTotalWagering: import("vue").ComputedRef<number>;
    getUserWager: import("vue").ComputedRef<number>;
    percentageWagering: import("vue").ComputedRef<number>;
    wageredNormalise: import("vue").ComputedRef<string>;
    totalWageringNormalise: import("vue").ComputedRef<string>;
    getCurrencies: import("vue").ComputedRef<import("../..").Currencies[]>;
    setUserBalance: (data: IUserAccount[]) => void;
}, "userCurrency" | "userWallets" | "getUserCashoutBalance" | "getUserRealBalanceNormalise" | "getUserBonusBalance" | "getUserBonusBalanceNormalize" | "getUserCommonBalance" | "getUserCommonBalanceNormalize" | "hasUserFatWallets" | "getUserTotalWagering" | "getUserWager" | "percentageWagering" | "wageredNormalise" | "totalWageringNormalise" | "getCurrencies">, Pick<{
    clearState: () => void;
    userCurrency: import("vue").ComputedRef<string>;
    balance: import("vue").Ref<{
        available_to_bet_with_locked_cent: number;
        hidden_at: string | null;
        deposit_available: boolean;
        selected_lottery_id: number;
        active: boolean;
        currency: import("../..").Currencies;
        amount_cents: number;
        available_to_cashout_cents: number;
    }[], IUserAccount[] | {
        available_to_bet_with_locked_cent: number;
        hidden_at: string | null;
        deposit_available: boolean;
        selected_lottery_id: number;
        active: boolean;
        currency: import("../..").Currencies;
        amount_cents: number;
        available_to_cashout_cents: number;
    }[]>;
    userWallets: import("vue").ComputedRef<IUserAccount[]>;
    updateUserBalance: ({ data }: {
        data: any;
    }) => void;
    getUserCashoutBalance: import("vue").ComputedRef<number>;
    getUserRealBalanceNormalise: import("vue").ComputedRef<string>;
    getUserBonusBalance: import("vue").ComputedRef<number>;
    getUserBonusBalanceNormalize: import("vue").ComputedRef<string>;
    getUserCommonBalance: import("vue").ComputedRef<number>;
    getUserCommonBalanceNormalize: import("vue").ComputedRef<string>;
    hasUserFatWallets: import("vue").ComputedRef<boolean>;
    getUserTotalWagering: import("vue").ComputedRef<number>;
    getUserWager: import("vue").ComputedRef<number>;
    percentageWagering: import("vue").ComputedRef<number>;
    wageredNormalise: import("vue").ComputedRef<string>;
    totalWageringNormalise: import("vue").ComputedRef<string>;
    getCurrencies: import("vue").ComputedRef<import("../..").Currencies[]>;
    setUserBalance: (data: IUserAccount[]) => void;
}, "clearState" | "updateUserBalance" | "setUserBalance">>;
