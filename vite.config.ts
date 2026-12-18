/// <reference types="vitest/config" />

import { globSync, readFileSync } from "node:fs";
import { relative, resolve } from "node:path";

import { defineConfig } from "vite";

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
    plugins: [],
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
