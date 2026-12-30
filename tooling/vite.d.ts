import type { Plugin } from "vite";

/** Rewrites root imports of unity-core-modules into subpath imports; meant for unit tests. */
export declare function unityCoreImports(): Plugin;

export declare function rewriteRootImports(code: string, map: Record<string, [ string, string ]>): string | null;
