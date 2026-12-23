import type { PiniaPlugin } from "pinia";

import { setUnityAdapters, setUnityConfig } from "./registry";
import type { UnityCoreOptions } from "./types";

/**
 * Registers the project configuration and adapters for unity-core-modules.
 * Call it once at app init, before any store or service is used: `pinia.use(createUnityCore({ config }))`.
 */
export function createUnityCore({ config, adapters = {} }: UnityCoreOptions): PiniaPlugin {
    setUnityConfig(config);
    setUnityAdapters(adapters);

    // the registry holds everything; the plugin only marks the place in the app init
    return () => {};
}
