import { afterEach, describe, expect, it, vi } from "vitest";

import { log } from "../../src/controllers/Logger";
import { useUserTermsAcceptingPopup } from "../../src/controllers/userTermsAcceptingPopup";
import { setUnityAdapters } from "../../src/core/registry";

vi.mock("../../src/services/user", () => ({
    updateAuthDetailsProviders: vi.fn(),
}));

vi.mock("../../src/store/user/userInfo", () => ({
    useUserInfo: () => ({ getUserInfo: { auth_fields_missed: [ "terms_acceptance" ] } }),
}));

vi.mock("../../src/store/multilang", () => ({
    useMultilangStore: () => ({ getUserGeo: "DE" }),
}));

vi.mock("../../src/controllers/Logger", () => ({
    log: { error: vi.fn() },
}));

describe("controllers/userTermsAcceptingPopup", () => {
    afterEach(() => {
        vi.clearAllMocks();
    });

    it("shows the support popup through the modal adapter", async () => {
        const show = vi.fn();
        setUnityAdapters({ modal: () => ({ show }), supportPopup: () => ({}) });

        useUserTermsAcceptingPopup().runShowingTermsPopup();

        await vi.waitFor(() => expect(show).toHaveBeenCalled());
        expect(show).toHaveBeenCalledWith(expect.objectContaining({
            name: "modal-support",
            blockCloseOverlay: true,
            props: { acceptHandler: expect.any(Function) },
        }));
    });

    it("logs an error when the modal adapter is not registered", async () => {
        useUserTermsAcceptingPopup().showAcceptTermsPopup();

        await vi.waitFor(() => expect(log.error).toHaveBeenCalled());
        expect(log.error).toHaveBeenCalledWith("SHOW_ACCEPT_TERMS_POPUP_ERROR", expect.any(Error));
    });
});
