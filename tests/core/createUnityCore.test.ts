import { createPinia, defineStore, setActivePinia } from "pinia";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp } from "vue";

import { createUnityCore } from "../../src/core/createUnityCore";
import { getUnityAdapter, getUnityConfig, resetUnityCore } from "../../src/core/registry";
import { createUnityConfigPlugin } from "../../src/plugins/ConfigPlugin";
import { createTestUnityConfig } from "../mocks/unityConfig";

type TestToast = { notify: () => string };

declare module "../../src/core/types" {
    interface UnityAdapters {
        testToast: TestToast;
    }
}

const useWithConfig = defineStore("withConfig", () => ({}), { projectConfiguration: true });
const useWithoutConfig = defineStore("withoutConfig", () => ({}));

function installPinia(plugin: ReturnType<typeof createUnityCore>) {
    const pinia = createPinia();

    pinia.use(plugin);
    // pinia applies plugins only after it is installed into an app
    createApp({}).use(pinia);
    setActivePinia(pinia);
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

    it("keeps $defaultProjectConfig for stores with projectConfiguration", () => {
        const config = createTestUnityConfig();

        installPinia(createUnityCore({ config }));

        expect(useWithConfig().$defaultProjectConfig).toEqual(config);
        expect(useWithoutConfig().$defaultProjectConfig).toBeUndefined();
    });

    it("deprecated createUnityConfigPlugin fills the registry too", () => {
        const config = createTestUnityConfig({ disabledCurrencies: [] });

        installPinia(createUnityConfigPlugin(config));

        expect(getUnityConfig("disabledCurrencies")).toEqual([]);
        expect(useWithConfig().$defaultProjectConfig).toEqual(config);
    });
});
