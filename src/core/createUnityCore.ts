import type { PiniaPlugin } from "pinia";

import { setUnityAdapters, setUnityConfig } from "./registry";
import type { UnityConfig, UnityCoreOptions } from "./types";

declare module "pinia" {
    // type parameters must match pinia's declaration for interface merging
    // eslint-disable-next-line unused-imports/no-unused-vars
    export interface DefineStoreOptionsBase<S, Store> {
        /** @deprecated read the config with `getUnityConfig(slice)` */
        projectConfiguration?: boolean
    }

    export interface PiniaCustomProperties {
        /** @deprecated read the config with `getUnityConfig(slice)` */
        $defaultProjectConfig: UnityConfig
    }
}

/**
 * Registers the project configuration and adapters for unity-core-modules.
 * Call it once at app init, before any store or service is used: `pinia.use(createUnityCore({ config }))`.
 */
export function createUnityCore({ config, adapters = {} }: UnityCoreOptions): PiniaPlugin {
    setUnityConfig(config);
    setUnityAdapters(adapters);

    return ({ store, options }) => {
        if (options.projectConfiguration) {
            store.$defaultProjectConfig = config;
        }
    };
}
