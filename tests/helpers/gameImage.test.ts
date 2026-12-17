import { describe, expect, it } from "vitest";

import { getGameCategoryImagePath, getGameImagePath } from "../../src/helpers/gameImage";

describe("gameImage", () => {
    it("builds the game image path from the configured cdn prefix", () => {
        expect(getGameImagePath("provider:game")).toBe("/some-bucket/i/s3/provider:game.png");
    });

    it("builds the category image path", () => {
        expect(getGameCategoryImagePath("slots")).toBe("/some-bucket/i/s3/logo-categories/slots.svg");
    });

    it("returns null for an empty category slug", () => {
        expect(getGameCategoryImagePath("")).toBeNull();
    });
});
