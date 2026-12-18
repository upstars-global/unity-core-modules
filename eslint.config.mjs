import browserConfig from "unity-eslint-config/browser";
import nodeConfig from "unity-eslint-config/node";

const commonConfig = {
    files: [ "**/*.{js,cjs,mjs,jsx,ts,mts,tsx}" ],
    ignores: [ "/node_modules/", "yarn.lock" ],
};

const legacyRules = {
    "preserve-caught-error": "off",
};

export default [
    ...browserConfig,
    ...nodeConfig,
    {
        ...commonConfig,
        name: "unity-core-modules",
        rules: {
            ...legacyRules,
            "@typescript-eslint/no-explicit-any": "error",
            "@typescript-eslint/ban-ts-comment": "error",
            "n/no-unsupported-features/node-builtins": [
                "error",
                {
                    version: ">=26.13.1",
                    ignores: [ "localStorage" ],
                },
            ],
        },
    },
    {
        name: "unity-core-modules/no-project-aliases",
        files: [ "src/**/*.{js,ts,vue}" ],
        rules: {
            "no-restricted-imports": [
                "error",
                {
                    patterns: [
                        {
                            regex: "^@(config|theme|helpers|modules|plugins|router|i18n|controllers|store|consts|components)(/|$)",
                            message: "The library must not import project modules: read a config slice or an adapter from core/registry.",
                        },
                    ],
                },
            ],
        },
    },
    {
        files: [ "**/*.cjs" ],
        languageOptions: {
            globals: {
                module: "readonly",
            },
        },
    },
];
