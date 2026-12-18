import { ILevel } from "../../models/levels";
import { IStatuses } from "../../services/api/DTO/statuses";
export declare const useLevelsStore: import("pinia").StoreDefinition<"levelsStore", Pick<{
    levels: import("vue").Ref<{
        name: string;
        status: boolean;
        id: string;
        levelNumber: number;
        min: number;
        max: number;
        image?: string | undefined;
        conditions?: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[] | undefined;
    }[], ILevel[] | {
        name: string;
        status: boolean;
        id: string;
        levelNumber: number;
        min: number;
        max: number;
        image?: string | undefined;
        conditions?: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[] | undefined;
    }[]>;
    groups: import("vue").Ref<{
        id: string;
        name: string;
        status: boolean;
        writable: boolean;
        conditions: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[];
    }[], IStatuses[] | {
        id: string;
        name: string;
        status: boolean;
        writable: boolean;
        conditions: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[];
    }[]>;
    getLevelsData: import("vue").ComputedRef<ILevel[]>;
    getLevels: import("vue").ComputedRef<{
        name: string;
        status: boolean;
        id: string;
        levelNumber: number;
        min: number;
        max: number;
        image?: string | undefined;
        conditions?: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[] | undefined;
    }[]>;
    getLevelsById: (id: string) => ILevel;
    getLevelImageById: (level: ILevel) => string;
    setLevelsData: (data: IStatuses[]) => void;
}, "levels" | "groups">, Pick<{
    levels: import("vue").Ref<{
        name: string;
        status: boolean;
        id: string;
        levelNumber: number;
        min: number;
        max: number;
        image?: string | undefined;
        conditions?: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[] | undefined;
    }[], ILevel[] | {
        name: string;
        status: boolean;
        id: string;
        levelNumber: number;
        min: number;
        max: number;
        image?: string | undefined;
        conditions?: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[] | undefined;
    }[]>;
    groups: import("vue").Ref<{
        id: string;
        name: string;
        status: boolean;
        writable: boolean;
        conditions: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[];
    }[], IStatuses[] | {
        id: string;
        name: string;
        status: boolean;
        writable: boolean;
        conditions: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[];
    }[]>;
    getLevelsData: import("vue").ComputedRef<ILevel[]>;
    getLevels: import("vue").ComputedRef<{
        name: string;
        status: boolean;
        id: string;
        levelNumber: number;
        min: number;
        max: number;
        image?: string | undefined;
        conditions?: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[] | undefined;
    }[]>;
    getLevelsById: (id: string) => ILevel;
    getLevelImageById: (level: ILevel) => string;
    setLevelsData: (data: IStatuses[]) => void;
}, "getLevelsData" | "getLevels">, Pick<{
    levels: import("vue").Ref<{
        name: string;
        status: boolean;
        id: string;
        levelNumber: number;
        min: number;
        max: number;
        image?: string | undefined;
        conditions?: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[] | undefined;
    }[], ILevel[] | {
        name: string;
        status: boolean;
        id: string;
        levelNumber: number;
        min: number;
        max: number;
        image?: string | undefined;
        conditions?: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[] | undefined;
    }[]>;
    groups: import("vue").Ref<{
        id: string;
        name: string;
        status: boolean;
        writable: boolean;
        conditions: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[];
    }[], IStatuses[] | {
        id: string;
        name: string;
        status: boolean;
        writable: boolean;
        conditions: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[];
    }[]>;
    getLevelsData: import("vue").ComputedRef<ILevel[]>;
    getLevels: import("vue").ComputedRef<{
        name: string;
        status: boolean;
        id: string;
        levelNumber: number;
        min: number;
        max: number;
        image?: string | undefined;
        conditions?: {
            persistent_comp_points: {
                type: string;
                exclude_end: boolean;
                min: number;
                max: number;
            };
        }[] | undefined;
    }[]>;
    getLevelsById: (id: string) => ILevel;
    getLevelImageById: (level: ILevel) => string;
    setLevelsData: (data: IStatuses[]) => void;
}, "getLevelsById" | "getLevelImageById" | "setLevelsData">>;
