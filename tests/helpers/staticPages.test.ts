import { describe, expect, it } from "vitest";

import { ROUTE_NAMES } from "../../src/consts/routeNames";
import { resolveUrlFromRoute } from "../../src/helpers/staticPages";

describe("helpers/staticPages resolveUrlFromRoute", () => {
    it("returns /home for the main route", () => {
        expect(resolveUrlFromRoute({ path: "/", name: ROUTE_NAMES.main })).toBe("/home");
    });

    it("prefers meta url and falls back to the path", () => {
        expect(resolveUrlFromRoute({ path: "/a", meta: { metaUrl: "/meta" } })).toBe("/meta");
        expect(resolveUrlFromRoute({ path: "/a", name: "Other" })).toBe("/a");
    });
});
