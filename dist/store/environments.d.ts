export declare const useEnvironments: import("pinia").StoreDefinition<"environments", Pick<{
    getEnvironments: import("vue").ComputedRef<{
        version: string;
        useMocker: boolean;
        baseUrl: string;
        environment: string;
        hostMetaPrefix: string;
    }>;
    baseUrl: import("vue").Ref<string, string>;
    useMocker: import("vue").Ref<boolean, boolean>;
    environment: import("vue").Ref<string, string>;
    version: import("vue").Ref<string, string>;
    isProduction: import("vue").ComputedRef<boolean>;
}, "baseUrl" | "useMocker" | "environment" | "version">, Pick<{
    getEnvironments: import("vue").ComputedRef<{
        version: string;
        useMocker: boolean;
        baseUrl: string;
        environment: string;
        hostMetaPrefix: string;
    }>;
    baseUrl: import("vue").Ref<string, string>;
    useMocker: import("vue").Ref<boolean, boolean>;
    environment: import("vue").Ref<string, string>;
    version: import("vue").Ref<string, string>;
    isProduction: import("vue").ComputedRef<boolean>;
}, "getEnvironments" | "isProduction">, Pick<{
    getEnvironments: import("vue").ComputedRef<{
        version: string;
        useMocker: boolean;
        baseUrl: string;
        environment: string;
        hostMetaPrefix: string;
    }>;
    baseUrl: import("vue").Ref<string, string>;
    useMocker: import("vue").Ref<boolean, boolean>;
    environment: import("vue").Ref<string, string>;
    version: import("vue").Ref<string, string>;
    isProduction: import("vue").ComputedRef<boolean>;
}, never>>;
