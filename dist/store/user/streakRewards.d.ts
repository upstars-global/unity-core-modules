import type { Dayjs } from "dayjs";
export type IStreakConfig = Record<string, string[]>;
export interface IParsedStreak {
    winnerGroup: string;
    dayGroups: string[];
    startDate: Dayjs;
    endDate: Dayjs;
}
export interface IStreakDay {
    dayNumber: number;
    date: string;
    isToday: boolean;
    isCompleted: boolean;
    isMissed: boolean;
    isFuture: boolean;
}
export declare enum StreakWidgetState {
    FirstDay = 1,
    Broken = 2,
    InProgress = 3,
    Completed = 4,
    Lost = 5,
    Claimed = 6,
    Guest = 7
}
export declare const useStreakRewards: import("pinia").StoreDefinition<"streakRewards", Pick<{
    streaksConfig: import("vue").ComputedRef<IStreakConfig | null>;
    sortedStreaks: import("vue").ComputedRef<IParsedStreak[]>;
    activeStreak: import("vue").ComputedRef<IParsedStreak | null>;
    nextStreak: import("vue").ComputedRef<IParsedStreak | null>;
    winnerGroup: import("vue").ComputedRef<string | null>;
    daysDetails: import("vue").ComputedRef<IStreakDay[]>;
    completedDaysCount: import("vue").ComputedRef<number>;
    allDaysCompleted: import("vue").ComputedRef<boolean>;
    currentDayNumber: import("vue").ComputedRef<number>;
    hasClaimedReward: import("vue").ComputedRef<boolean>;
    isStreakOver: import("vue").ComputedRef<boolean>;
    showDays: import("vue").ComputedRef<boolean>;
    showTimer: import("vue").ComputedRef<boolean>;
    widgetState: import("vue").ComputedRef<StreakWidgetState>;
}, never>, Pick<{
    streaksConfig: import("vue").ComputedRef<IStreakConfig | null>;
    sortedStreaks: import("vue").ComputedRef<IParsedStreak[]>;
    activeStreak: import("vue").ComputedRef<IParsedStreak | null>;
    nextStreak: import("vue").ComputedRef<IParsedStreak | null>;
    winnerGroup: import("vue").ComputedRef<string | null>;
    daysDetails: import("vue").ComputedRef<IStreakDay[]>;
    completedDaysCount: import("vue").ComputedRef<number>;
    allDaysCompleted: import("vue").ComputedRef<boolean>;
    currentDayNumber: import("vue").ComputedRef<number>;
    hasClaimedReward: import("vue").ComputedRef<boolean>;
    isStreakOver: import("vue").ComputedRef<boolean>;
    showDays: import("vue").ComputedRef<boolean>;
    showTimer: import("vue").ComputedRef<boolean>;
    widgetState: import("vue").ComputedRef<StreakWidgetState>;
}, "winnerGroup" | "streaksConfig" | "sortedStreaks" | "activeStreak" | "nextStreak" | "daysDetails" | "completedDaysCount" | "allDaysCompleted" | "currentDayNumber" | "hasClaimedReward" | "isStreakOver" | "showDays" | "showTimer" | "widgetState">, Pick<{
    streaksConfig: import("vue").ComputedRef<IStreakConfig | null>;
    sortedStreaks: import("vue").ComputedRef<IParsedStreak[]>;
    activeStreak: import("vue").ComputedRef<IParsedStreak | null>;
    nextStreak: import("vue").ComputedRef<IParsedStreak | null>;
    winnerGroup: import("vue").ComputedRef<string | null>;
    daysDetails: import("vue").ComputedRef<IStreakDay[]>;
    completedDaysCount: import("vue").ComputedRef<number>;
    allDaysCompleted: import("vue").ComputedRef<boolean>;
    currentDayNumber: import("vue").ComputedRef<number>;
    hasClaimedReward: import("vue").ComputedRef<boolean>;
    isStreakOver: import("vue").ComputedRef<boolean>;
    showDays: import("vue").ComputedRef<boolean>;
    showTimer: import("vue").ComputedRef<boolean>;
    widgetState: import("vue").ComputedRef<StreakWidgetState>;
}, never>>;
