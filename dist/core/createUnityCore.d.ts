import type { PiniaPlugin } from "pinia";
import type { UnityCoreOptions } from "./types";
/**
 * Registers the project configuration and adapters for unity-core-modules.
 * Call it once at app init, before any store or service is used: `pinia.use(createUnityCore({ config }))`.
 */
export declare function createUnityCore({ config, adapters }: UnityCoreOptions): PiniaPlugin;
