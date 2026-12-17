import type { Currencies } from "../models/enums/currencies";

/**
 * Project configuration, split into slices by domain.
 * Each slice is read on its own with `getUnityConfig(slice)`.
 * Optional slices have library defaults (see `UNITY_CONFIG_DEFAULTS`).
 */
export interface UnityConfig {
    featureFlags: Record<string, boolean>;
    disabledCurrencies?: Currencies[];
    referralStag?: string;
}

/**
 * Project implementations the library needs but must not import directly
 * (popups, toasts, notifications, etc.). Filled in by the next stages of the
 * refactoring; a project may also extend it with module augmentation.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type -- extended by later stages and augmentation
export interface UnityAdapters {}

export type UnityAdapterLoader<T> = () => T | Promise<T>;

export type UnityAdapterLoaders = {
    [K in keyof UnityAdapters]: UnityAdapterLoader<UnityAdapters[K]>;
};

export interface UnityCoreOptions {
    config: UnityConfig;
    adapters?: Partial<UnityAdapterLoaders>;
}
