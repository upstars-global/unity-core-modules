import { beforeEach } from "vitest";

beforeEach(async () => {
    const { createPinia, setActivePinia } = await import("pinia");
    const { setUnityAdapters, setUnityConfig } = await import("../src/core/registry");
    const { createTestUnityConfig } = await import("./mocks/unityConfig");

    setUnityConfig(createTestUnityConfig());
    setUnityAdapters({});
    setActivePinia(createPinia());
});
