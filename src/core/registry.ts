import type { UnityAdapterLoaders, UnityAdapters, UnityConfig } from "./types";

/** Values for optional slices a project may omit. */
export const UNITY_CONFIG_DEFAULTS = {
    disabledCurrencies: [],
    referralStag: undefined,
} satisfies Partial<UnityConfig>;

/*
 * Module-level registry. The configuration depends only on the project build and is the same
 * for every SSR request, so a singleton is safe here and works outside pinia (http, helpers, controllers).
 */
let projectConfig: Partial<UnityConfig> | null = null;
let adapterLoaders: Partial<UnityAdapterLoaders> = {};
const adapterCache = new Map<keyof UnityAdapters, Promise<unknown>>();

/**
 * Registers the configuration. Apps pass the full config through `createUnityCore`;
 * a process that uses only a few helpers (e.g. the Express server) may register only the slices it needs.
 */
export function setUnityConfig(config: Partial<UnityConfig>): void {
    projectConfig = { ...UNITY_CONFIG_DEFAULTS, ...config };
}

export function setUnityAdapters(loaders: Partial<UnityAdapterLoaders>): void {
    adapterLoaders = { ...loaders };
    adapterCache.clear();
}

export function isUnityCoreInitialized(): boolean {
    return projectConfig !== null;
}

export function getUnityConfig<K extends keyof UnityConfig>(slice: K): UnityConfig[K] {
    if (!projectConfig) {
        throw new Error(`[unity-core] getUnityConfig("${ String(slice) }") called before createUnityCore()`);
    }

    if (!(slice in projectConfig)) {
        throw new Error(`[unity-core] config slice "${ String(slice) }" is not registered`);
    }

    return projectConfig[slice] as UnityConfig[K];
}

export function getUnityAdapter<K extends keyof UnityAdapters>(name: K): Promise<UnityAdapters[K]> {
    const cached = adapterCache.get(name);

    if (cached) {
        return cached as Promise<UnityAdapters[K]>;
    }

    const loader = adapterLoaders[name];

    if (!loader) {
        return Promise.reject(new Error(`[unity-core] adapter "${ String(name) }" is not registered in createUnityCore()`));
    }

    const pending = Promise.resolve()
        .then(() => loader())
        .catch((error: unknown) => {
            // let the next call retry, e.g. after a failed chunk load
            adapterCache.delete(name);

            throw error;
        });

    adapterCache.set(name, pending);

    return pending as Promise<UnityAdapters[K]>;
}

/** Test helper: drops config, adapters and the adapter cache. */
export function resetUnityCore(): void {
    projectConfig = null;
    adapterLoaders = {};
    adapterCache.clear();
}
