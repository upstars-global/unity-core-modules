import { describe, expect, it } from "vitest";

import { artifactPackageJson, buildBranchRef, PACKAGE_FILES } from "../../scripts/release-artifact.mjs";

describe("artifactPackageJson", () => {
    const pkg = {
        name: "unity-core-modules",
        version: "1.132.0",
        type: "module",
        exports: {
            ".": { types: "./dist/index.d.ts", default: "./dist/index.js" },
            "./vite": { types: "./tooling/vite.d.ts", default: "./tooling/vite.mjs" },
            "./src/*": "./src/*.ts",
            "./src/helpers/PhoneHelpers": "./src/helpers/PhoneHelpers/index.ts",
            "./types/*": "./types/*.ts",
            "./*": { types: "./dist/*.d.ts", default: "./dist/*.js" },
        },
        scripts: { prepare: "yarn build", build: "vite build" },
        "lint-staged": { "*.ts": "eslint --fix" },
        dependencies: { vue: "^3.5.0" },
        devDependencies: { vite: "^5.4.0" },
    };

    it("drops scripts, dev tooling and source exports", () => {
        const result = artifactPackageJson(pkg, "1.133.0");

        expect(result).not.toHaveProperty("scripts");
        expect(result).not.toHaveProperty("devDependencies");
        expect(result).not.toHaveProperty("lint-staged");
        expect(Object.keys(result.exports)).toEqual([ ".", "./vite", "./types/*", "./*" ]);
    });

    it("keeps runtime fields, sets the version and the file list", () => {
        const result = artifactPackageJson(pkg, "1.133.0");

        expect(result).toMatchObject({ name: "unity-core-modules", type: "module", version: "1.133.0", dependencies: pkg.dependencies });
        expect(result.files).toEqual(PACKAGE_FILES);
        expect(PACKAGE_FILES).toEqual(expect.arrayContaining([ "dist", "tooling", "types", "ai-kit" ]));
        expect(PACKAGE_FILES).not.toContain("src");
    });
});

describe("buildBranchRef", () => {
    it("prefixes the task branch", () => {
        expect(buildBranchRef("UN-3593")).toBe("build/UN-3593");
        expect(buildBranchRef("feature/UN-1")).toBe("build/feature/UN-1");
    });

    it.each([ "", "a b", "a..b", "a:b", "a~1", "a@{1}" ])("rejects %j", (branch) => {
        expect(() => buildBranchRef(branch)).toThrow("invalid branch name");
    });
});
