import { describe, expect, it } from "vitest";

import { rewriteRootImports } from "../../tooling/vite.mjs";

const map: Record<string, [ string, string ]> = {
    useUserInfo: [ "store/user/userInfo", "useUserInfo" ],
    useCommon: [ "store/common", "useCommon" ],
    log: [ "controllers/Logger", "log" ],
    CoveryController: [ "controllers/CoveryController", "default" ],
};

describe("rewriteRootImports", () => {
    it("returns null when the code has no root import", () => {
        expect(rewriteRootImports("import { ref } from \"vue\";", map)).toBeNull();
        expect(rewriteRootImports("import { a } from \"unity-core-modules/store/common\";", map)).toBeNull();
    });

    it("splits a root import by owner module and keeps aliases", () => {
        const code = "import { useUserInfo, log as logger, CoveryController as Covery } from \"unity-core-modules\";";

        expect(rewriteRootImports(code, map)).toBe([
            "import { useUserInfo } from \"unity-core-modules/store/user/userInfo\";",
            "import { log as logger } from \"unity-core-modules/controllers/Logger\";",
            "import { default as Covery } from \"unity-core-modules/controllers/CoveryController\";",
        ].join(" "));
    });

    it("groups names of one module and keeps the line count", () => {
        const code = "import {\n    useCommon,\n    useUserInfo,\n} from \"unity-core-modules\";\nrun();";
        const result = rewriteRootImports(code, map);

        expect(result?.split("\n")).toHaveLength(code.split("\n").length);
        expect(result).toContain("import { useCommon } from \"unity-core-modules/store/common\";");
        expect(result?.endsWith("run();")).toBe(true);
    });

    it("drops type specifiers and keeps unknown names on the root import", () => {
        const code = "import { type UnityConfig, useCommon, missing } from 'unity-core-modules';";

        expect(rewriteRootImports(code, map)).toBe(
            "import { useCommon } from 'unity-core-modules/store/common'; import { missing } from 'unity-core-modules';",
        );
    });

    it("rewrites re-exports", () => {
        expect(rewriteRootImports("export { useCommon } from \"unity-core-modules\";", map))
            .toBe("export { useCommon } from \"unity-core-modules/store/common\";");
    });
});
