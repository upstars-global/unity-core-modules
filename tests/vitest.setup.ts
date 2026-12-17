import { beforeEach, vi } from "vitest";

beforeEach(async () => {
    const { createPinia, setActivePinia } = await import("pinia");
    const { setUnityAdapters, setUnityConfig } = await import("../src/core/registry");
    const { createTestUnityConfig } = await import("./mocks/unityConfig");

    setUnityConfig(createTestUnityConfig());
    setUnityAdapters({});
    setActivePinia(createPinia());
});

vi.mock("@helpers/lootBoxes", () => ({}));

vi.mock("@helpers/user", () => ({
    getUserVipGroup: () => {
        return true;
    },
    getUserIsDiamond: () => {
        return true;
    },
}));

vi.mock("@modules/Limits/limitConstants", () => ({
    LIMIT_TYPE_COOLING_OFF: "cooling_off",
    LIMIT_TYPE_DEPOSIT: "deposit",
}));
