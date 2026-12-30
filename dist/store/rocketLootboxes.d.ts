import { type LootboxMap, ModeLootbox, RocketLootboxSkin } from "../models/lootboxes";
export declare const useRocketLootboxesStore: import("pinia").StoreDefinition<"rocketLootboxes", Pick<{
    lootboxes: import("vue").ComputedRef<LootboxMap>;
    notUsedLootboxes: import("vue").ComputedRef<ModeLootbox[]>;
    skin: import("vue").ComputedRef<RocketLootboxSkin>;
}, never>, Pick<{
    lootboxes: import("vue").ComputedRef<LootboxMap>;
    notUsedLootboxes: import("vue").ComputedRef<ModeLootbox[]>;
    skin: import("vue").ComputedRef<RocketLootboxSkin>;
}, "lootboxes" | "skin" | "notUsedLootboxes">, Pick<{
    lootboxes: import("vue").ComputedRef<LootboxMap>;
    notUsedLootboxes: import("vue").ComputedRef<ModeLootbox[]>;
    skin: import("vue").ComputedRef<RocketLootboxSkin>;
}, never>>;
