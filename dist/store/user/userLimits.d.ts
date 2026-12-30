import { type IUserLimit } from "../../services/api/DTO/userLimits";
export declare const useUserLimits: import("pinia").StoreDefinition<"userLimits", Pick<{
    limits: import("vue").Ref<{
        period: string;
        status: string;
        disable_at: string | null;
        confirm_until: string | null;
        parent_type: string | null;
        strategy: string | null;
        created_at: string | null;
        id: number;
        type: string;
        accounts: {
            currency: string;
            amount_cents: number;
            current_value_amount_cents: number;
            active_until: string;
        }[];
    }[], IUserLimit[] | {
        period: string;
        status: string;
        disable_at: string | null;
        confirm_until: string | null;
        parent_type: string | null;
        strategy: string | null;
        created_at: string | null;
        id: number;
        type: string;
        accounts: {
            currency: string;
            amount_cents: number;
            current_value_amount_cents: number;
            active_until: string;
        }[];
    }[]>;
    getUserLimits: import("vue").ComputedRef<{
        period: string;
        status: string;
        disable_at: string | null;
        confirm_until: string | null;
        parent_type: string | null;
        strategy: string | null;
        created_at: string | null;
        id: number;
        type: string;
        accounts: {
            currency: string;
            amount_cents: number;
            current_value_amount_cents: number;
            active_until: string;
        }[];
    }[]>;
    setUserLimits: (newLimits: IUserLimit[]) => void;
    getLimitsByType: (type: string) => IUserLimit[];
    isOneLimitReached: import("vue").ComputedRef<boolean>;
    hasDepositLimit: import("vue").ComputedRef<boolean | undefined>;
    hasSomeReachedLimit: import("vue").ComputedRef<boolean>;
    setOnlyFiatLimits: (value: boolean) => void;
    clearState: () => void;
}, "limits">, Pick<{
    limits: import("vue").Ref<{
        period: string;
        status: string;
        disable_at: string | null;
        confirm_until: string | null;
        parent_type: string | null;
        strategy: string | null;
        created_at: string | null;
        id: number;
        type: string;
        accounts: {
            currency: string;
            amount_cents: number;
            current_value_amount_cents: number;
            active_until: string;
        }[];
    }[], IUserLimit[] | {
        period: string;
        status: string;
        disable_at: string | null;
        confirm_until: string | null;
        parent_type: string | null;
        strategy: string | null;
        created_at: string | null;
        id: number;
        type: string;
        accounts: {
            currency: string;
            amount_cents: number;
            current_value_amount_cents: number;
            active_until: string;
        }[];
    }[]>;
    getUserLimits: import("vue").ComputedRef<{
        period: string;
        status: string;
        disable_at: string | null;
        confirm_until: string | null;
        parent_type: string | null;
        strategy: string | null;
        created_at: string | null;
        id: number;
        type: string;
        accounts: {
            currency: string;
            amount_cents: number;
            current_value_amount_cents: number;
            active_until: string;
        }[];
    }[]>;
    setUserLimits: (newLimits: IUserLimit[]) => void;
    getLimitsByType: (type: string) => IUserLimit[];
    isOneLimitReached: import("vue").ComputedRef<boolean>;
    hasDepositLimit: import("vue").ComputedRef<boolean | undefined>;
    hasSomeReachedLimit: import("vue").ComputedRef<boolean>;
    setOnlyFiatLimits: (value: boolean) => void;
    clearState: () => void;
}, "getUserLimits" | "isOneLimitReached" | "hasDepositLimit" | "hasSomeReachedLimit">, Pick<{
    limits: import("vue").Ref<{
        period: string;
        status: string;
        disable_at: string | null;
        confirm_until: string | null;
        parent_type: string | null;
        strategy: string | null;
        created_at: string | null;
        id: number;
        type: string;
        accounts: {
            currency: string;
            amount_cents: number;
            current_value_amount_cents: number;
            active_until: string;
        }[];
    }[], IUserLimit[] | {
        period: string;
        status: string;
        disable_at: string | null;
        confirm_until: string | null;
        parent_type: string | null;
        strategy: string | null;
        created_at: string | null;
        id: number;
        type: string;
        accounts: {
            currency: string;
            amount_cents: number;
            current_value_amount_cents: number;
            active_until: string;
        }[];
    }[]>;
    getUserLimits: import("vue").ComputedRef<{
        period: string;
        status: string;
        disable_at: string | null;
        confirm_until: string | null;
        parent_type: string | null;
        strategy: string | null;
        created_at: string | null;
        id: number;
        type: string;
        accounts: {
            currency: string;
            amount_cents: number;
            current_value_amount_cents: number;
            active_until: string;
        }[];
    }[]>;
    setUserLimits: (newLimits: IUserLimit[]) => void;
    getLimitsByType: (type: string) => IUserLimit[];
    isOneLimitReached: import("vue").ComputedRef<boolean>;
    hasDepositLimit: import("vue").ComputedRef<boolean | undefined>;
    hasSomeReachedLimit: import("vue").ComputedRef<boolean>;
    setOnlyFiatLimits: (value: boolean) => void;
    clearState: () => void;
}, "setUserLimits" | "getLimitsByType" | "setOnlyFiatLimits" | "clearState">>;
