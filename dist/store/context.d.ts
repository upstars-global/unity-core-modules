import type { IClientContext } from "../models/clientContext";
export declare const useContextStore: import("pinia").StoreDefinition<"context", Pick<{
    getContext: (() => Promise<IClientContext>) & {
        clearCache(): void;
    };
    context: import("vue").Ref<IClientContext | undefined, IClientContext | undefined>;
    pending: import("vue").ComputedRef<boolean>;
    isBotUA: import("vue").ComputedRef<boolean | undefined>;
}, "context">, Pick<{
    getContext: (() => Promise<IClientContext>) & {
        clearCache(): void;
    };
    context: import("vue").Ref<IClientContext | undefined, IClientContext | undefined>;
    pending: import("vue").ComputedRef<boolean>;
    isBotUA: import("vue").ComputedRef<boolean | undefined>;
}, "pending" | "isBotUA">, Pick<{
    getContext: (() => Promise<IClientContext>) & {
        clearCache(): void;
    };
    context: import("vue").Ref<IClientContext | undefined, IClientContext | undefined>;
    pending: import("vue").ComputedRef<boolean>;
    isBotUA: import("vue").ComputedRef<boolean | undefined>;
}, "getContext">>;
