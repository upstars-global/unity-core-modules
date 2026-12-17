import { beforeEach, describe, expect, it, vi } from "vitest";

import {
    getUnityAdapter,
    getUnityConfig,
    isUnityCoreInitialized,
    resetUnityCore,
    setUnityAdapters,
    setUnityConfig,
} from "../../src/core/registry";
import { createTestUnityConfig } from "../mocks/unityConfig";

type TestModal = { show: (name: string) => string };

declare module "../../src/core/types" {
    interface UnityAdapters {
        testModal: TestModal;
    }
}

describe("unity-core registry", () => {
    beforeEach(() => {
        resetUnityCore();
    });

    describe("getUnityConfig", () => {
        it("throws a named error when called before init", () => {
            expect(isUnityCoreInitialized()).toBe(false);
            expect(() => getUnityConfig("featureFlags"))
                .toThrow("getUnityConfig(\"featureFlags\") called before createUnityCore()");
        });

        it("returns the requested slice", () => {
            setUnityConfig(createTestUnityConfig({ referralStag: "stag_1" }));

            expect(isUnityCoreInitialized()).toBe(true);
            expect(getUnityConfig("referralStag")).toBe("stag_1");
            expect(getUnityConfig("featureFlags").enableConpoints).toBe(true);
        });

        it("returns the library default for an optional slice the project did not pass", () => {
            setUnityConfig({ featureFlags: {} });

            expect(getUnityConfig("disabledCurrencies")).toEqual([]);
            expect(getUnityConfig("referralStag")).toBeUndefined();
        });

        it("throws a named error for a slice that is not registered", () => {
            setUnityConfig({ featureFlags: {} });

            expect(() => getUnityConfig("locales")).toThrow("config slice \"locales\" is not registered");
        });

        it("accepts a partial config with only the slices a process needs", () => {
            const { locales } = createTestUnityConfig();

            setUnityConfig({ locales });

            expect(getUnityConfig("locales")).toBe(locales);
        });

        it("replaces the config on repeated init", () => {
            setUnityConfig(createTestUnityConfig({ referralStag: "first" }));
            setUnityConfig(createTestUnityConfig({ referralStag: "second" }));

            expect(getUnityConfig("referralStag")).toBe("second");
        });
    });

    describe("getUnityAdapter", () => {
        it("rejects when the adapter is not registered", async () => {
            await expect(getUnityAdapter("testModal"))
                .rejects.toThrow("adapter \"testModal\" is not registered");
        });

        it("loads the adapter lazily and only once", async () => {
            const modal: TestModal = { show: (name) => `shown ${ name }` };
            const loader = vi.fn(async () => modal);

            setUnityAdapters({ testModal: loader });

            expect(loader).not.toHaveBeenCalled();

            const [ first, second ] = await Promise.all([
                getUnityAdapter("testModal"),
                getUnityAdapter("testModal"),
            ]);

            expect(first.show("popup")).toBe("shown popup");
            expect(second).toBe(first);
            expect(loader).toHaveBeenCalledTimes(1);
        });

        it("accepts a synchronous loader", async () => {
            const modal: TestModal = { show: () => "sync" };

            setUnityAdapters({ testModal: () => modal });

            await expect(getUnityAdapter("testModal")).resolves.toBe(modal);
        });

        it("retries after a failed load", async () => {
            const modal: TestModal = { show: () => "ok" };
            const loader = vi.fn()
                .mockRejectedValueOnce(new Error("chunk failed"))
                .mockResolvedValueOnce(modal);

            setUnityAdapters({ testModal: loader });

            await expect(getUnityAdapter("testModal")).rejects.toThrow("chunk failed");
            await expect(getUnityAdapter("testModal")).resolves.toBe(modal);
            expect(loader).toHaveBeenCalledTimes(2);
        });

        it("drops the cache when adapters are registered again", async () => {
            const firstModal: TestModal = { show: () => "first" };
            const secondModal: TestModal = { show: () => "second" };

            setUnityAdapters({ testModal: () => firstModal });
            await expect(getUnityAdapter("testModal")).resolves.toBe(firstModal);

            setUnityAdapters({ testModal: () => secondModal });
            await expect(getUnityAdapter("testModal")).resolves.toBe(secondModal);
        });
    });
});
