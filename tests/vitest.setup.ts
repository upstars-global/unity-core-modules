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

vi.mock("@src/config/gift", () => ({
    STATUSES_GIFT_CANCELED: "canceled",
    STATUSES_GIFT_FINISHED: "finished",
    STATUSES_GIFT_EXPIRED: "expired",
    STATUSES_GIFT_WAGERDONE: "wager_done",
    STATUSES_GIFT_LOST: "lost",
    STATUSES_GIFT_HANDLEBETS: "handle_bets",
    STATUSES_GIFT_ISSUED: "issued",
    STATUSES_LOST_GIFT: [
        "finished",
        "canceled",
        "expired",
        "wager_done",
        "lost",
    ],
    TYPE_GIFT_BONUS: "bonus",
    TYPE_GIFT_DEPOSIT: "deposit",
    TYPE_GIFT_REGISTRATION: "registration",
    TYPE_GIFT_FS: "fs",
// @ts-expect-error -- TS2554: Expected 1-2 arguments, but got 3.
}), { virtual: true });

vi.mock("@modules/Limits/limitConstants", () => ({
    LIMIT_TYPE_COOLING_OFF: "cooling_off",
    LIMIT_TYPE_DEPOSIT: "deposit",
}));
