import { describe, expect, it } from "vitest";

import { dayjs } from "../../src/helpers/dayjs";

describe("helpers/dayjs", () => {
    it("registers the plugins the library relies on", () => {
        expect(dayjs.utc("2026-03-01T10:00:00Z").hour()).toBe(10);
        expect(dayjs("05/03/2026", "DD/MM/YYYY").month()).toBe(2);
        expect(dayjs("2026-03-02").isSameOrAfter("2026-03-01")).toBe(true);
        expect(dayjs().isToday()).toBe(true);
    });
});
