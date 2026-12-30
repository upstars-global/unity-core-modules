export declare const useManagePages: import("pinia").StoreDefinition<"managePages", Pick<{
    pageConfiguration: import("vue").Ref<Record<string, boolean> | undefined, Record<string, boolean> | undefined>;
    isEnablePageBySlug: (slug: string) => boolean;
    setPageConfiguration: (config: Record<string, boolean>) => void;
}, "pageConfiguration">, Pick<{
    pageConfiguration: import("vue").Ref<Record<string, boolean> | undefined, Record<string, boolean> | undefined>;
    isEnablePageBySlug: (slug: string) => boolean;
    setPageConfiguration: (config: Record<string, boolean>) => void;
}, never>, Pick<{
    pageConfiguration: import("vue").Ref<Record<string, boolean> | undefined, Record<string, boolean> | undefined>;
    isEnablePageBySlug: (slug: string) => boolean;
    setPageConfiguration: (config: Record<string, boolean>) => void;
}, "isEnablePageBySlug" | "setPageConfiguration">>;
