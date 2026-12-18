import type { UnityAdapterLoaders, UnityAdapters, UnityConfig } from "./types";
/** Values for optional slices a project may omit. */
export declare const UNITY_CONFIG_DEFAULTS: {
    disabledCurrencies: never[];
    referralStag: undefined;
};
/**
 * Registers the configuration. Apps pass the full config through `createUnityCore`;
 * a process that uses only a few helpers (e.g. the Express server) may register only the slices it needs.
 */
export declare function setUnityConfig(config: Partial<UnityConfig>): void;
export declare function setUnityAdapters(loaders: Partial<UnityAdapterLoaders>): void;
export declare function isUnityCoreInitialized(): boolean;
export declare function getUnityConfig<K extends keyof UnityConfig>(slice: K): UnityConfig[K];
export declare function getUnityAdapter<K extends keyof UnityAdapters>(name: K): Promise<UnityAdapters[K]>;
/** Test helper: drops config, adapters and the adapter cache. */
export declare function resetUnityCore(): void;
