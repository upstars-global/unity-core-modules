import { createUnityCore } from "../core/createUnityCore";
import type { UnityConfig } from "../core/types";

/** @deprecated use `createUnityCore({ config })` from `src/core` */
export const createUnityConfigPlugin = (configProject: UnityConfig) => createUnityCore({ config: configProject });
