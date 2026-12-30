import type { IJackpotItem } from "../services/api/DTO/jackpot";
export declare const useJackpots: import("pinia").StoreDefinition<"jackpots", Pick<{
    jackpotsList: import("vue").Ref<{
        id: number;
        name: string;
        allowed_currencies: string[];
        currency: import("..").Currencies;
        external_id: string;
        games: string[];
        identifier: string;
        state: string;
        levels: {
            amount_cents: number;
            available_amount_cents: number;
            current_award_value: number;
            id: number;
            identifier: string;
            index: number;
            name: string;
            periods: [];
            state: string;
            total_amount_cents: number;
            working_days: null;
        }[];
    }[], IJackpotItem[] | {
        id: number;
        name: string;
        allowed_currencies: string[];
        currency: import("..").Currencies;
        external_id: string;
        games: string[];
        identifier: string;
        state: string;
        levels: {
            amount_cents: number;
            available_amount_cents: number;
            current_award_value: number;
            id: number;
            identifier: string;
            index: number;
            name: string;
            periods: [];
            state: string;
            total_amount_cents: number;
            working_days: null;
        }[];
    }[]>;
    jackpotsActiveList: import("vue").ComputedRef<IJackpotItem[]>;
    updateJackpotItemInList: ({ data: jackpotItem }: {
        data: IJackpotItem;
    }) => void;
    setJackpotsList: (data: IJackpotItem[]) => void;
}, "jackpotsList">, Pick<{
    jackpotsList: import("vue").Ref<{
        id: number;
        name: string;
        allowed_currencies: string[];
        currency: import("..").Currencies;
        external_id: string;
        games: string[];
        identifier: string;
        state: string;
        levels: {
            amount_cents: number;
            available_amount_cents: number;
            current_award_value: number;
            id: number;
            identifier: string;
            index: number;
            name: string;
            periods: [];
            state: string;
            total_amount_cents: number;
            working_days: null;
        }[];
    }[], IJackpotItem[] | {
        id: number;
        name: string;
        allowed_currencies: string[];
        currency: import("..").Currencies;
        external_id: string;
        games: string[];
        identifier: string;
        state: string;
        levels: {
            amount_cents: number;
            available_amount_cents: number;
            current_award_value: number;
            id: number;
            identifier: string;
            index: number;
            name: string;
            periods: [];
            state: string;
            total_amount_cents: number;
            working_days: null;
        }[];
    }[]>;
    jackpotsActiveList: import("vue").ComputedRef<IJackpotItem[]>;
    updateJackpotItemInList: ({ data: jackpotItem }: {
        data: IJackpotItem;
    }) => void;
    setJackpotsList: (data: IJackpotItem[]) => void;
}, "jackpotsActiveList">, Pick<{
    jackpotsList: import("vue").Ref<{
        id: number;
        name: string;
        allowed_currencies: string[];
        currency: import("..").Currencies;
        external_id: string;
        games: string[];
        identifier: string;
        state: string;
        levels: {
            amount_cents: number;
            available_amount_cents: number;
            current_award_value: number;
            id: number;
            identifier: string;
            index: number;
            name: string;
            periods: [];
            state: string;
            total_amount_cents: number;
            working_days: null;
        }[];
    }[], IJackpotItem[] | {
        id: number;
        name: string;
        allowed_currencies: string[];
        currency: import("..").Currencies;
        external_id: string;
        games: string[];
        identifier: string;
        state: string;
        levels: {
            amount_cents: number;
            available_amount_cents: number;
            current_award_value: number;
            id: number;
            identifier: string;
            index: number;
            name: string;
            periods: [];
            state: string;
            total_amount_cents: number;
            working_days: null;
        }[];
    }[]>;
    jackpotsActiveList: import("vue").ComputedRef<IJackpotItem[]>;
    updateJackpotItemInList: ({ data: jackpotItem }: {
        data: IJackpotItem;
    }) => void;
    setJackpotsList: (data: IJackpotItem[]) => void;
}, "updateJackpotItemInList" | "setJackpotsList">>;
