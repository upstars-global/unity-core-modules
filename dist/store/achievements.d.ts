import { type IStatuses } from "../services/api/DTO/statuses";
type IAchievement = Omit<IStatuses, "status" | "id"> & {
    frontend_identifier: string | number;
    status: string;
    money_budget_cents: string;
    id: number;
};
export declare const useAchievements: import("pinia").StoreDefinition<"achievements", Pick<{
    getAchievementsAll: import("vue").ComputedRef<IAchievement[]>;
    getDepCountForAchiev: import("vue").ComputedRef<number>;
    getAchievementsActive: import("vue").ComputedRef<IAchievement[]>;
    getAchievementsHistory: import("vue").ComputedRef<IAchievement[]>;
}, never>, Pick<{
    getAchievementsAll: import("vue").ComputedRef<IAchievement[]>;
    getDepCountForAchiev: import("vue").ComputedRef<number>;
    getAchievementsActive: import("vue").ComputedRef<IAchievement[]>;
    getAchievementsHistory: import("vue").ComputedRef<IAchievement[]>;
}, "getAchievementsAll" | "getDepCountForAchiev" | "getAchievementsActive" | "getAchievementsHistory">, Pick<{
    getAchievementsAll: import("vue").ComputedRef<IAchievement[]>;
    getDepCountForAchiev: import("vue").ComputedRef<number>;
    getAchievementsActive: import("vue").ComputedRef<IAchievement[]>;
    getAchievementsHistory: import("vue").ComputedRef<IAchievement[]>;
}, never>>;
export {};
