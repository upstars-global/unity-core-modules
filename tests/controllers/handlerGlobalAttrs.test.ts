// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useGlobalHandler } from "../../src/controllers/handlerGlobalAttrs";
import { setUnityAdapters } from "../../src/core/registry";
import { putUserSubscription } from "../../src/services/user";

const mocks = vi.hoisted(() => ({
    subscriptions: { receive_promos: false },
    unmount: [] as Array<() => void>,
}));

vi.mock("vue", async (importOriginal) => ({
    ...await importOriginal<typeof import("vue")>(),
    onMounted: (fn: () => void) => fn(),
    onBeforeUnmount: (fn: () => void) => mocks.unmount.push(fn),
}));

vi.mock("vue-i18n", () => ({
    useI18n: () => ({ t: (key: string) => key }),
}));

vi.mock("../../src/services/user", () => ({
    putUserSubscription: vi.fn(),
}));

vi.mock("../../src/store/user/userInfo", () => ({
    useUserInfo: () => ({ getUserSubscriptions: mocks.subscriptions }),
}));

vi.mock("../../src/controllers/Logger", () => ({
    log: { error: vi.fn() },
}));

function clickPromoButton(): void {
    const button = document.createElement("button");
    button.dataset.action = "subscription-to-promo";
    document.body.append(button);
    button.click();
    button.remove();
}

describe("controllers/handlerGlobalAttrs", () => {
    const show = vi.fn();

    beforeEach(() => {
        mocks.subscriptions.receive_promos = false;
        setUnityAdapters({ toast: () => ({ show }) });
        useGlobalHandler();
    });

    afterEach(() => {
        mocks.unmount.splice(0).forEach((fn) => fn());
        vi.clearAllMocks();
    });

    it("subscribes to promos and shows the toast from the adapter", async () => {
        clickPromoButton();

        await vi.waitFor(() => expect(show).toHaveBeenCalled());
        expect(putUserSubscription).toHaveBeenCalledWith({ subscription_params: { receive_promos: true } });
        expect(show).toHaveBeenCalledWith(expect.objectContaining({
            type: "successfully",
            text: "NOTIFICATIONS.SUCCESS_RECAEVED_PROMO",
        }));
    });

    it("does not subscribe again when the user is already subscribed", async () => {
        mocks.subscriptions.receive_promos = true;

        clickPromoButton();

        await vi.waitFor(() => expect(show).toHaveBeenCalled());
        expect(putUserSubscription).not.toHaveBeenCalled();
        expect(show).toHaveBeenCalledWith(expect.objectContaining({
            text: "NOTIFICATIONS.SUCCESS_ALREADY_SUBSCRIBED_PROMO",
        }));
    });
});
