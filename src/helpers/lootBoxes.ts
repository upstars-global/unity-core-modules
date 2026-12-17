import { EnumLootboxState } from "../models/enums/lootboxes";
import type { ILootbox } from "../services/api/DTO/lootboxes";

export const MART_WHEEL_GROUP_KEY = "manual_wheel";
export const DEPOSIT_WHEEL_GROUP_KEY = "wheel";

export function filterIssuedLootBoxes(list: ILootbox[]): ILootbox[] {
    if (!Array.isArray(list)) {
        return [];
    }

    return list.filter(({ stage, group_key }) => {
        return stage === EnumLootboxState.issued &&
            (group_key.startsWith(MART_WHEEL_GROUP_KEY) || group_key.startsWith(DEPOSIT_WHEEL_GROUP_KEY));
    });
}
