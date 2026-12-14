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

    it("propagates the original personal_limit HTTP error", async() => {
        const error = Object.assign(new Error("HTTP 403"), {
            response: { status: 403, data: { error: "personal_limit" } },
        });
        vi.mocked(loadGameLaunchOptionsReq).mockRejectedValue(error);

        await expect(loadGameLaunchUrl("bgmng/BurningChilli243/419776")).rejects.toBe(error);
    });
});
