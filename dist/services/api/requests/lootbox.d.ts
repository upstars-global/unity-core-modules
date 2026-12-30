import type { ILootbox, ILootboxesFileConfig } from "../DTO/lootboxes";
export declare function loadMockLootboxWheelConfigs(): Promise<ILootboxesFileConfig | undefined>;
export declare function loadMockLootboxWheelSegmentsConfigs(): Promise<Record<string, ILootboxesFileConfig> | undefined>;
export declare function getLootboxesReq(): Promise<ILootbox[] | undefined>;
export declare function activateLootboxReq(id: number): Promise<unknown>;
export declare function loadBetBonusReq(type: string, id: string): Promise<unknown>;
