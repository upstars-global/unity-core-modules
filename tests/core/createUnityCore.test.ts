import { beforeEach, describe, expect, it } from "vitest";

import { createUnityCore } from "../../src/core/createUnityCore";
import { getUnityAdapter, getUnityConfig, resetUnityCore } from "../../src/core/registry";
import { createTestUnityConfig } from "../mocks/unityConfig";

type TestToast = { notify: () => string };

declare module "../../src/core/types" {
    interface UnityAdapters {
        testToast: TestToast;
    }
}

describe("createUnityCore", () => {
    beforeEach(() => {
        resetUnityCore();
    });

    it("fills the registry with config and adapters", async () => {
        const toast: TestToast = { notify: () => "notified" };

        createUnityCore({
            config: createTestUnityConfig({ referralStag: "stag_2" }),
            adapters: { testToast: () => toast },
        });

        expect(getUnityConfig("referralStag")).toBe("stag_2");
        await expect(getUnityAdapter("testToast")).resolves.toBe(toast);
    });
});
