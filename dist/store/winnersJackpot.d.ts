import type { IJackpotWinner } from "../models/winner";
export declare const useJackpotWinners: import("pinia").StoreDefinition<"winnersJackpot", Pick<{
    sortBiggestWinnersList: import("vue").ComputedRef<{
        amount_cents: number;
        jackpot_name: string;
        jackpot_level_name: string;
        approved_at: string;
        created_at: string;
        jackpot_level_external_code: string;
        jackpot_external_code: string;
        user_name: string;
        jackpot_original_currency: string;
        jackpot_original_amount_cents: number;
    }[]>;
    sortLatestWinnersList: import("vue").ComputedRef<{
        amount_cents: number;
        jackpot_name: string;
        jackpot_level_name: string;
        approved_at: string;
        created_at: string;
        jackpot_level_external_code: string;
        jackpot_external_code: string;
        user_name: string;
        jackpot_original_currency: string;
        jackpot_original_amount_cents: number;
    }[]>;
    setWinnersData: (data: IJackpotWinner[]) => void;
}, never>, Pick<{
    sortBiggestWinnersList: import("vue").ComputedRef<{
        amount_cents: number;
        jackpot_name: string;
        jackpot_level_name: string;
        approved_at: string;
        created_at: string;
        jackpot_level_external_code: string;
        jackpot_external_code: string;
        user_name: string;
        jackpot_original_currency: string;
        jackpot_original_amount_cents: number;
    }[]>;
    sortLatestWinnersList: import("vue").ComputedRef<{
        amount_cents: number;
        jackpot_name: string;
        jackpot_level_name: string;
        approved_at: string;
        created_at: string;
        jackpot_level_external_code: string;
        jackpot_external_code: string;
        user_name: string;
        jackpot_original_currency: string;
        jackpot_original_amount_cents: number;
    }[]>;
    setWinnersData: (data: IJackpotWinner[]) => void;
}, "sortBiggestWinnersList" | "sortLatestWinnersList">, Pick<{
    sortBiggestWinnersList: import("vue").ComputedRef<{
        amount_cents: number;
        jackpot_name: string;
        jackpot_level_name: string;
        approved_at: string;
        created_at: string;
        jackpot_level_external_code: string;
        jackpot_external_code: string;
        user_name: string;
        jackpot_original_currency: string;
        jackpot_original_amount_cents: number;
    }[]>;
    sortLatestWinnersList: import("vue").ComputedRef<{
        amount_cents: number;
        jackpot_name: string;
        jackpot_level_name: string;
        approved_at: string;
        created_at: string;
        jackpot_level_external_code: string;
        jackpot_external_code: string;
        user_name: string;
        jackpot_original_currency: string;
        jackpot_original_amount_cents: number;
    }[]>;
    setWinnersData: (data: IJackpotWinner[]) => void;
}, "setWinnersData">>;
