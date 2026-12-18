import { describe, expect, it } from "vitest";

import { filterIssuedLootBoxes } from "../../src/helpers/lootBoxes";
import { EnumLootboxState } from "../../src/models/enums/lootboxes";
import type { ILootbox } from "../../src/services/api/DTO/lootboxes";

const lootbox = (stage: string, group_key: string) => ({ stage, group_key } as unknown as ILootbox);

describe("filterIssuedLootBoxes", () => {
    it("keeps issued wheel and manual wheel lootboxes", () => {
        const list = [
            lootbox(EnumLootboxState.issued, "wheel_deposit"),
            lootbox(EnumLootboxState.issued, "manual_wheel_mart"),
            lootbox(EnumLootboxState.issued, "chest"),
            lootbox("used", "wheel_deposit"),
        ];

        expect(filterIssuedLootBoxes(list)).toEqual([ list[0], list[1] ]);
    });

    it("returns an empty list for a non-array value", () => {
        expect(filterIssuedLootBoxes(null as unknown as ILootbox[])).toEqual([]);
    });
});
