import { dayjs } from "../../helpers/dayjs";
import { type Currencies } from "../../models/enums/currencies";
import type { IVipAdventuresDayConfig } from "../../models/vipAdventures";
import type { IPrizeConfigItem, IVipAdventuresConfig, IVipProgress } from "../../services/api/DTO/vipAdventuresDTO";
export declare function parseAdventuresTitleDayConfig(title: string): {
    day: string;
    step: number;
    stepTotal: number;
};
export declare function parseGiftAdventureTitle(title: string): {
    step: number;
    giftTitle: string;
    day: string;
} | string;
export declare const useVipAdventures: import("pinia").StoreDefinition<"vipAdventures", Pick<{
    vipAdventuresFullConfig: import("vue").Ref<IVipAdventuresConfig | undefined, IVipAdventuresConfig | undefined>;
    vipAdventuresConfigFile: import("vue").ComputedRef<IPrizeConfigItem[] | undefined>;
    vipAdventuresVariables: import("vue").ComputedRef<Record<string, Record<Currencies, string>>>;
    vipAdventuresDays: import("vue").ComputedRef<IVipAdventuresDayConfig[]>;
    superDay: import("vue").ComputedRef<void | IVipAdventuresDayConfig>;
    userVipStatusProgress: import("vue").Ref<IVipProgress | undefined, IVipProgress | undefined>;
    userGroupForAdventure: import("vue").ComputedRef<string | undefined>;
    calendarConfig: import("vue").ComputedRef<{
        index: number;
        fullDate: string;
        day: number;
        weekday: number;
        month: number;
        today: boolean;
        isCompleted: boolean;
    }[]>;
    superConfig: import("vue").ComputedRef<{
        index: number;
        today: boolean;
    }>;
    toDay: import("vue").ComputedRef<dayjs.Dayjs>;
    isConfigLoaded: import("vue").Ref<boolean, boolean>;
}, "vipAdventuresFullConfig" | "userVipStatusProgress" | "isConfigLoaded">, Pick<{
    vipAdventuresFullConfig: import("vue").Ref<IVipAdventuresConfig | undefined, IVipAdventuresConfig | undefined>;
    vipAdventuresConfigFile: import("vue").ComputedRef<IPrizeConfigItem[] | undefined>;
    vipAdventuresVariables: import("vue").ComputedRef<Record<string, Record<Currencies, string>>>;
    vipAdventuresDays: import("vue").ComputedRef<IVipAdventuresDayConfig[]>;
    superDay: import("vue").ComputedRef<void | IVipAdventuresDayConfig>;
    userVipStatusProgress: import("vue").Ref<IVipProgress | undefined, IVipProgress | undefined>;
    userGroupForAdventure: import("vue").ComputedRef<string | undefined>;
    calendarConfig: import("vue").ComputedRef<{
        index: number;
        fullDate: string;
        day: number;
        weekday: number;
        month: number;
        today: boolean;
        isCompleted: boolean;
    }[]>;
    superConfig: import("vue").ComputedRef<{
        index: number;
        today: boolean;
    }>;
    toDay: import("vue").ComputedRef<dayjs.Dayjs>;
    isConfigLoaded: import("vue").Ref<boolean, boolean>;
}, "vipAdventuresConfigFile" | "vipAdventuresVariables" | "vipAdventuresDays" | "superDay" | "userGroupForAdventure" | "calendarConfig" | "superConfig" | "toDay">, Pick<{
    vipAdventuresFullConfig: import("vue").Ref<IVipAdventuresConfig | undefined, IVipAdventuresConfig | undefined>;
    vipAdventuresConfigFile: import("vue").ComputedRef<IPrizeConfigItem[] | undefined>;
    vipAdventuresVariables: import("vue").ComputedRef<Record<string, Record<Currencies, string>>>;
    vipAdventuresDays: import("vue").ComputedRef<IVipAdventuresDayConfig[]>;
    superDay: import("vue").ComputedRef<void | IVipAdventuresDayConfig>;
    userVipStatusProgress: import("vue").Ref<IVipProgress | undefined, IVipProgress | undefined>;
    userGroupForAdventure: import("vue").ComputedRef<string | undefined>;
    calendarConfig: import("vue").ComputedRef<{
        index: number;
        fullDate: string;
        day: number;
        weekday: number;
        month: number;
        today: boolean;
        isCompleted: boolean;
    }[]>;
    superConfig: import("vue").ComputedRef<{
        index: number;
        today: boolean;
    }>;
    toDay: import("vue").ComputedRef<dayjs.Dayjs>;
    isConfigLoaded: import("vue").Ref<boolean, boolean>;
}, never>>;
