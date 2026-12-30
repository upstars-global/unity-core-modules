/// <reference types="vitest/config" />

import { existsSync, globSync, readFileSync } from "node:fs";
import { relative, resolve } from "node:path";

import { defineConfig, type Plugin } from "vite";

const packageJson = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8")) as {
    dependencies: Record<string, string>;
};
const dependencies = Object.keys(packageJson.dependencies);

/** Every module of `src` is an entry, so each one is reachable by subpath as well as from the barrels. */
const entries = Object.fromEntries(
    globSync("src/**/*.ts", { exclude: [ "**/*.d.ts" ] }).map((file) => [
        relative("src", file).replace(/\.ts$/, ""),
        resolve(file),
    ]),
);

/**
 * `yarn dev` (`vite build --watch`): Rollup writes every module on each rebuild, and an application on `yarn link`
 * would reload once per file. In watch mode only outputs whose content changed are written.
 */
function writeChangedOnly(): Plugin {
    let watch = false;
    let outDir = "";

    return {
        name: "unity-core-modules:write-changed-only",
        configResolved(config) {
            watch = Boolean(config.build.watch);
            outDir = resolve(config.root, config.build.outDir);
        },
        generateBundle(_options, bundle) {
            if (!watch) {
                return;
            }

            for (const [ fileName, output ] of Object.entries(bundle)) {
                const target = resolve(outDir, fileName);

                if (!existsSync(target)) {
                    continue;
                }

                const current = readFileSync(target, "utf8");
                const next = output.type === "chunk" ? output.code : String(output.source);

                // on disk a chunk also ends with the sourceMappingURL comment that Rollup appends when writing
                if (current === next || current.replace(/\n\/\/# sourceMappingURL=\S+\s*$/, "") === next.replace(/\s+$/, "")) {
                    delete bundle[fileName];
                }
            }
        },
    };
}

export default defineConfig({
    build: {
        lib: {
            entry: entries,
            formats: [ "es" ],
        },
        outDir: "dist",
        emptyOutDir: true,
        sourcemap: true,
        minify: false,
        target: "es2022",
        rollupOptions: {
            // dependencies and their subpaths (`dayjs/plugin/utc`) stay imports of the app
            external: (id) => dependencies.some((name) => id === name || id.startsWith(`${ name }/`)),
            output: {
                preserveModules: true,
                preserveModulesRoot: "src",
                entryFileNames: "[name].js",
            },
        },
    },
    plugins: [ writeChangedOnly() ],
    // @ts-expect-error -- TS2769: No overload matches this call.
    test: {
        reporters: process.env.GITHUB_ACTIONS ? [ "dot", "github-actions" ] : [ "dot" ],
        setupFiles: "./tests/vitest.setup.ts",
        coverage: {
            provider: "v8",
            reporter: [ "text", "json-summary", "json" ],
            include: [ "src/**/*.ts" ],
            exclude: [
                "src/services/**",
                "src/models/**",
                "src/consts/**",
                // generated barrels: re-exports only
                "src/index.ts",
                "src/*/index.ts",
            ],
            reportOnFailure: true,
        },
        alias: [
            {
                find: /^@(config|controllers|helpers|plugins|theme|modules)/,
                replacement: "/tests/mocks/$1",
            },
        ],
        server: {
            deps: {
                external: [
                    "vue",
                    "pinia",
                    /^@front\/core/,
                    /^@(consts|components|controllers|helpers|theme|modules|store)/,
                ],
            },
        },
    },
});
