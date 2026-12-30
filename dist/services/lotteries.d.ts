export declare function loadLotteriesList(): Promise<void>;
export declare function loadLotteryStatuses(): Promise<void>;
export declare function loadLotteryByID(id: number): Promise<{
    id: number;
    title: string;
    currency: string;
    frontend_identifier: string;
    in_progress: boolean;
    start_at: string;
    end_at: string;
    finished_at: string | null;
    chargeable_comp_points_budget: number;
    persistent_comp_points_budget: number;
    comp_points_ticket_price: number;
    money_budget: number;
    money_budget_cents: number;
    group_ids: number[];
    prizes: {
        id: number;
        stuff: string;
        award_place: number;
        nickname: string | null;
        wager_multiplier: number;
        money_budget_percent: number;
        money_award: number;
        money_award_cents: number;
        chargeable_comp_points_percent: number;
        persistent_comp_points_percent: number;
        persistent_comp_points: number;
        chargeable_comp_points: number;
        freespins_count: number;
        ticket: string | null;
    }[];
    deposit_scale_rules: {
        EUR: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        GBP: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        USD: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        CAD: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        AUD: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        NOK: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        PLN: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        NZD: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        JPY: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        BRL: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        INR: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        BTC: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        BCH: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        ETH: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        LTC: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        DOG: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        USDT: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        USDC: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        BNB: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        ADA: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
        TRX: {
            from_amount_cents: number;
            price_cents: number;
            currency: import("..").Currencies;
            active: boolean;
        }[];
    };
    max_tickets_count_to_player: number | null;
    lottery_tickets_count: number;
} | null>;
export declare function loadLotteryStatusByID(id: number): Promise<void>;
