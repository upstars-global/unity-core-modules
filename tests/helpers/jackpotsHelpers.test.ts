import { describe, expect, it } from "vitest";

import { setUnityConfig } from "../../src/core/registry";
import { prepareJackpotsBanners } from "../../src/helpers/jackpotsHelpers";
import type { IBannerConfig } from "../../src/models/banners";
import type { IJackpotItem } from "../../src/services/api/DTO/jackpot";
import { useJackpots } from "../../src/store/jackpots";
import { createTestUnityConfig } from "../mocks/unityConfig";

describe("helpers/jackpotsHelpers prepareJackpotsBanners", () => {
    it("translates the banner title with the configured i18n", () => {
        setUnityConfig(createTestUnityConfig({ i18n: { t: (key) => `t:${ key }` } }));
        useJackpots().jackpotsList.push({
            identifier: "mystic",
            currency: "EUR",
            levels: [ { amount_cents: 100 }, { amount_cents: 200 } ],
        } as IJackpotItem);

        const banner = prepareJackpotsBanners({ id: "mystic" } as IBannerConfig);

        expect(banner.title).toEqual({ text: "t:JACKPOTS.ITEM.mystic.TITLE" });
        expect(banner.description).toEqual(expect.objectContaining({ size: "medium" }));
    });

    it("returns the banner as is without a matching jackpot", () => {
        const banner = { id: "none" } as IBannerConfig;

        expect(prepareJackpotsBanners(banner)).toBe(banner);
    });
});
