import { beforeEach, describe, expect, it, vi } from "vitest";

import { loadGameLaunchOptionsReq } from "../../src/services/api/requests/games";
import { loadGameLaunchUrl } from "../../src/services/games";

vi.mock("../../src/services/api/requests/games", () => ({ loadGameLaunchOptionsReq: vi.fn() }));
vi.mock("../../src/controllers/Logger", () => ({ log: { error: vi.fn() } }));
vi.mock("../../src/controllers/Smartico", () => ({ trackSmarticoAction: vi.fn() }));

describe("loadGameLaunchUrl", () => {
    beforeEach(() => {
        vi.mocked(loadGameLaunchOptionsReq).mockReset();
    });

    it("returns the URL from launch options", async () => {
        vi.mocked(loadGameLaunchOptionsReq).mockResolvedValue({ launch_url: "https://provider.test/launch/game" });

        await expect(loadGameLaunchUrl("bgmng/BurningChilli243/419776"))
            .resolves.toBe("https://provider.test/launch/game");
        expect(loadGameLaunchOptionsReq).toHaveBeenCalledWith("bgmng/BurningChilli243/419776");
    });

    it("recognizes the personal_limit response observed on SS", async() => {
        vi.mocked(loadGameLaunchOptionsReq).mockRejectedValue(Object.assign(new Error("HTTP 403"), {
            response: { status: 403, data: { error: "personal_limit" } },
        }));

        expect(await loadGameLaunchUrl("bgmng/BurningChilli243/419776")).toBeNull();
    });

    it.each([
        { status: 403, data: { error: "phone_verification" } },
        { status: 404, data: { error: "personal_limit" } },
        { status: 403, data: null },
        { status: 403, data: "Forbidden" },
        { status: 500, data: {} },
        undefined,
    ])("does not treat an unrelated failure as a personal limit: %j", async(response) => {
        const error = Object.assign(new Error("request failed"), { response });
        vi.mocked(loadGameLaunchOptionsReq).mockRejectedValue(error);

        await expect(loadGameLaunchUrl("bgmng/BurningChilli243/419776")).rejects.toBe(error);
    });
});
