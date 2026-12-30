import type { IDepositInsuranceStatus } from "../models/user";
import type { GiftAllItem, IGift, IGiftDeposit, IGiftFreeSpins, IGiftModifyConfig } from "../services/api/DTO/gifts";
import { IDailyGiftConfig } from "../services/api/DTO/gifts";
export declare const useGiftsStore: import("pinia").StoreDefinition<"giftsStore", Pick<{
    giftsAll: import("vue").ComputedRef<GiftAllItem[]>;
    giftsCounter: import("vue").ComputedRef<number>;
    gifts: import("vue").Ref<{
        id: number;
        title: string;
        amount_cents: number;
        currency: string;
        stage: import("..").GiftState;
        strategy: string;
        amount_wager_requirement_cents: number;
        amount_wager_cents: number;
        created_at: string;
        activatable_until: string | null;
        valid_until: string;
        activatable: boolean;
        cancelable: boolean;
        type: string;
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[], IGift[] | {
        id: number;
        title: string;
        amount_cents: number;
        currency: string;
        stage: import("..").GiftState;
        strategy: string;
        amount_wager_requirement_cents: number;
        amount_wager_cents: number;
        created_at: string;
        activatable_until: string | null;
        valid_until: string;
        activatable: boolean;
        cancelable: boolean;
        type: string;
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[]>;
    giftsActual: import("vue").ComputedRef<IGift[]>;
    giftsLost: import("vue").ComputedRef<IGift[]>;
    giftsNew: import("vue").ComputedRef<GiftAllItem[]>;
    giftsActive: import("vue").ComputedRef<GiftAllItem[]>;
    dailyBonusConfig: import("vue").Ref<Record<string, IDailyGiftConfig> | undefined, Record<string, IDailyGiftConfig> | undefined>;
    setGifts: (value: IGift[]) => void;
    setAdditionalGifts: (value: Record<string, IGiftDeposit>) => void;
    setDepositGiftsAll: (value: IGiftDeposit[]) => void;
    setRegistrationGiftsAll: (value: IGiftDeposit[]) => void;
    setFSGiftsAll: (value: IGiftFreeSpins[]) => void;
    registrationGiftsAll: import("vue").Ref<{
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[], IGiftDeposit[] | {
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[]>;
    depositGiftsAll: import("vue").Ref<{
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[], IGiftDeposit[] | {
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[]>;
    depositGifts: import("vue").ComputedRef<IGiftDeposit[]>;
    fsGiftsAll: import("vue").Ref<{
        id: number;
        title: string;
        freespins_total: number;
        freespins_performed: null;
        bet_level: number;
        stage: import("..").GiftState;
        games: string[];
        games_info: [];
        activation_path: string;
        provider: string;
        currency: string;
        created_at: string;
        activatable_until: string;
        valid_until: null;
        activatable: boolean;
        activation_condition: null;
        cancelable: boolean;
        group_key: boolean | string;
        type: string;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[], IGiftFreeSpins[] | {
        id: number;
        title: string;
        freespins_total: number;
        freespins_performed: null;
        bet_level: number;
        stage: import("..").GiftState;
        games: string[];
        games_info: [];
        activation_path: string;
        provider: string;
        currency: string;
        created_at: string;
        activatable_until: string;
        valid_until: null;
        activatable: boolean;
        activation_condition: null;
        cancelable: boolean;
        group_key: boolean | string;
        type: string;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[]>;
    fsGifts: import("vue").ComputedRef<IGiftFreeSpins[]>;
    giftsStoreClear: () => void;
    depositInsuranceGift: import("vue").Ref<IDepositInsuranceStatus | undefined, IDepositInsuranceStatus | undefined>;
    getDepositInsuranceGift: import("vue").ComputedRef<IDepositInsuranceStatus | undefined>;
    setDepositInsuranceGift: (data: IDepositInsuranceStatus | undefined) => void;
    disabledBonuses: import("vue").Ref<string[], string[]>;
    setDisabledBonuses: (value: string[]) => void;
    modifyGiftsConfig: import("vue").Ref<{
        group_keys: string[];
        logo: string;
        url: string;
    }[], IGiftModifyConfig[] | {
        group_keys: string[];
        logo: string;
        url: string;
    }[]>;
    setModifyGiftsConfig: (value: IGiftModifyConfig[]) => void;
    isLoadingGiftData: import("vue").Ref<boolean, boolean>;
    setGiftsLoading: (value: boolean) => void;
    setDailyBonusConfig: (value: Record<string, IDailyGiftConfig>) => void;
    activeDepositGift: import("vue").Ref<{
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    } | null, IGiftDeposit | {
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    } | null>;
    activeDepositGiftGroupID: import("vue").ComputedRef<string | {
        currency: string;
        amount_cents: number;
    } | null>;
    activeDepositGiftMinDep: import("vue").ComputedRef<string | 0>;
    giftMatchInUserGroup: import("vue").ComputedRef<IGiftDeposit | undefined>;
    giftMatchInUserGroupID: import("vue").ComputedRef<string | {
        currency: string;
        amount_cents: number;
    } | null>;
    getDepositGiftGroupID: (gift: IGiftDeposit) => string | {
        currency: string;
        amount_cents: number;
    } | null;
    setActiveDepositGift: (value: IGiftDeposit | null) => void;
}, "gifts" | "dailyBonusConfig" | "registrationGiftsAll" | "depositGiftsAll" | "fsGiftsAll" | "depositInsuranceGift" | "disabledBonuses" | "modifyGiftsConfig" | "isLoadingGiftData" | "activeDepositGift">, Pick<{
    giftsAll: import("vue").ComputedRef<GiftAllItem[]>;
    giftsCounter: import("vue").ComputedRef<number>;
    gifts: import("vue").Ref<{
        id: number;
        title: string;
        amount_cents: number;
        currency: string;
        stage: import("..").GiftState;
        strategy: string;
        amount_wager_requirement_cents: number;
        amount_wager_cents: number;
        created_at: string;
        activatable_until: string | null;
        valid_until: string;
        activatable: boolean;
        cancelable: boolean;
        type: string;
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[], IGift[] | {
        id: number;
        title: string;
        amount_cents: number;
        currency: string;
        stage: import("..").GiftState;
        strategy: string;
        amount_wager_requirement_cents: number;
        amount_wager_cents: number;
        created_at: string;
        activatable_until: string | null;
        valid_until: string;
        activatable: boolean;
        cancelable: boolean;
        type: string;
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[]>;
    giftsActual: import("vue").ComputedRef<IGift[]>;
    giftsLost: import("vue").ComputedRef<IGift[]>;
    giftsNew: import("vue").ComputedRef<GiftAllItem[]>;
    giftsActive: import("vue").ComputedRef<GiftAllItem[]>;
    dailyBonusConfig: import("vue").Ref<Record<string, IDailyGiftConfig> | undefined, Record<string, IDailyGiftConfig> | undefined>;
    setGifts: (value: IGift[]) => void;
    setAdditionalGifts: (value: Record<string, IGiftDeposit>) => void;
    setDepositGiftsAll: (value: IGiftDeposit[]) => void;
    setRegistrationGiftsAll: (value: IGiftDeposit[]) => void;
    setFSGiftsAll: (value: IGiftFreeSpins[]) => void;
    registrationGiftsAll: import("vue").Ref<{
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[], IGiftDeposit[] | {
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[]>;
    depositGiftsAll: import("vue").Ref<{
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[], IGiftDeposit[] | {
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[]>;
    depositGifts: import("vue").ComputedRef<IGiftDeposit[]>;
    fsGiftsAll: import("vue").Ref<{
        id: number;
        title: string;
        freespins_total: number;
        freespins_performed: null;
        bet_level: number;
        stage: import("..").GiftState;
        games: string[];
        games_info: [];
        activation_path: string;
        provider: string;
        currency: string;
        created_at: string;
        activatable_until: string;
        valid_until: null;
        activatable: boolean;
        activation_condition: null;
        cancelable: boolean;
        group_key: boolean | string;
        type: string;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[], IGiftFreeSpins[] | {
        id: number;
        title: string;
        freespins_total: number;
        freespins_performed: null;
        bet_level: number;
        stage: import("..").GiftState;
        games: string[];
        games_info: [];
        activation_path: string;
        provider: string;
        currency: string;
        created_at: string;
        activatable_until: string;
        valid_until: null;
        activatable: boolean;
        activation_condition: null;
        cancelable: boolean;
        group_key: boolean | string;
        type: string;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[]>;
    fsGifts: import("vue").ComputedRef<IGiftFreeSpins[]>;
    giftsStoreClear: () => void;
    depositInsuranceGift: import("vue").Ref<IDepositInsuranceStatus | undefined, IDepositInsuranceStatus | undefined>;
    getDepositInsuranceGift: import("vue").ComputedRef<IDepositInsuranceStatus | undefined>;
    setDepositInsuranceGift: (data: IDepositInsuranceStatus | undefined) => void;
    disabledBonuses: import("vue").Ref<string[], string[]>;
    setDisabledBonuses: (value: string[]) => void;
    modifyGiftsConfig: import("vue").Ref<{
        group_keys: string[];
        logo: string;
        url: string;
    }[], IGiftModifyConfig[] | {
        group_keys: string[];
        logo: string;
        url: string;
    }[]>;
    setModifyGiftsConfig: (value: IGiftModifyConfig[]) => void;
    isLoadingGiftData: import("vue").Ref<boolean, boolean>;
    setGiftsLoading: (value: boolean) => void;
    setDailyBonusConfig: (value: Record<string, IDailyGiftConfig>) => void;
    activeDepositGift: import("vue").Ref<{
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    } | null, IGiftDeposit | {
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    } | null>;
    activeDepositGiftGroupID: import("vue").ComputedRef<string | {
        currency: string;
        amount_cents: number;
    } | null>;
    activeDepositGiftMinDep: import("vue").ComputedRef<string | 0>;
    giftMatchInUserGroup: import("vue").ComputedRef<IGiftDeposit | undefined>;
    giftMatchInUserGroupID: import("vue").ComputedRef<string | {
        currency: string;
        amount_cents: number;
    } | null>;
    getDepositGiftGroupID: (gift: IGiftDeposit) => string | {
        currency: string;
        amount_cents: number;
    } | null;
    setActiveDepositGift: (value: IGiftDeposit | null) => void;
}, "giftsAll" | "giftsCounter" | "giftsActual" | "giftsLost" | "giftsNew" | "giftsActive" | "depositGifts" | "fsGifts" | "getDepositInsuranceGift" | "activeDepositGiftGroupID" | "activeDepositGiftMinDep" | "giftMatchInUserGroup" | "giftMatchInUserGroupID">, Pick<{
    giftsAll: import("vue").ComputedRef<GiftAllItem[]>;
    giftsCounter: import("vue").ComputedRef<number>;
    gifts: import("vue").Ref<{
        id: number;
        title: string;
        amount_cents: number;
        currency: string;
        stage: import("..").GiftState;
        strategy: string;
        amount_wager_requirement_cents: number;
        amount_wager_cents: number;
        created_at: string;
        activatable_until: string | null;
        valid_until: string;
        activatable: boolean;
        cancelable: boolean;
        type: string;
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[], IGift[] | {
        id: number;
        title: string;
        amount_cents: number;
        currency: string;
        stage: import("..").GiftState;
        strategy: string;
        amount_wager_requirement_cents: number;
        amount_wager_cents: number;
        created_at: string;
        activatable_until: string | null;
        valid_until: string;
        activatable: boolean;
        cancelable: boolean;
        type: string;
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[]>;
    giftsActual: import("vue").ComputedRef<IGift[]>;
    giftsLost: import("vue").ComputedRef<IGift[]>;
    giftsNew: import("vue").ComputedRef<GiftAllItem[]>;
    giftsActive: import("vue").ComputedRef<GiftAllItem[]>;
    dailyBonusConfig: import("vue").Ref<Record<string, IDailyGiftConfig> | undefined, Record<string, IDailyGiftConfig> | undefined>;
    setGifts: (value: IGift[]) => void;
    setAdditionalGifts: (value: Record<string, IGiftDeposit>) => void;
    setDepositGiftsAll: (value: IGiftDeposit[]) => void;
    setRegistrationGiftsAll: (value: IGiftDeposit[]) => void;
    setFSGiftsAll: (value: IGiftFreeSpins[]) => void;
    registrationGiftsAll: import("vue").Ref<{
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[], IGiftDeposit[] | {
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[]>;
    depositGiftsAll: import("vue").Ref<{
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[], IGiftDeposit[] | {
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[]>;
    depositGifts: import("vue").ComputedRef<IGiftDeposit[]>;
    fsGiftsAll: import("vue").Ref<{
        id: number;
        title: string;
        freespins_total: number;
        freespins_performed: null;
        bet_level: number;
        stage: import("..").GiftState;
        games: string[];
        games_info: [];
        activation_path: string;
        provider: string;
        currency: string;
        created_at: string;
        activatable_until: string;
        valid_until: null;
        activatable: boolean;
        activation_condition: null;
        cancelable: boolean;
        group_key: boolean | string;
        type: string;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[], IGiftFreeSpins[] | {
        id: number;
        title: string;
        freespins_total: number;
        freespins_performed: null;
        bet_level: number;
        stage: import("..").GiftState;
        games: string[];
        games_info: [];
        activation_path: string;
        provider: string;
        currency: string;
        created_at: string;
        activatable_until: string;
        valid_until: null;
        activatable: boolean;
        activation_condition: null;
        cancelable: boolean;
        group_key: boolean | string;
        type: string;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    }[]>;
    fsGifts: import("vue").ComputedRef<IGiftFreeSpins[]>;
    giftsStoreClear: () => void;
    depositInsuranceGift: import("vue").Ref<IDepositInsuranceStatus | undefined, IDepositInsuranceStatus | undefined>;
    getDepositInsuranceGift: import("vue").ComputedRef<IDepositInsuranceStatus | undefined>;
    setDepositInsuranceGift: (data: IDepositInsuranceStatus | undefined) => void;
    disabledBonuses: import("vue").Ref<string[], string[]>;
    setDisabledBonuses: (value: string[]) => void;
    modifyGiftsConfig: import("vue").Ref<{
        group_keys: string[];
        logo: string;
        url: string;
    }[], IGiftModifyConfig[] | {
        group_keys: string[];
        logo: string;
        url: string;
    }[]>;
    setModifyGiftsConfig: (value: IGiftModifyConfig[]) => void;
    isLoadingGiftData: import("vue").Ref<boolean, boolean>;
    setGiftsLoading: (value: boolean) => void;
    setDailyBonusConfig: (value: Record<string, IDailyGiftConfig>) => void;
    activeDepositGift: import("vue").Ref<{
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    } | null, IGiftDeposit | {
        id: string;
        title: string;
        bonuses: [{
            title: string;
            type: string;
            conditions: [{
                field: string;
                type: string;
                value: string[] | [{
                    currency: string;
                    amount_cents: number;
                }];
            }];
            attributes: [];
            result_bonus: [];
            boxes?: [{
                bonuses: [{
                    conditions: [];
                }];
            }] | undefined;
        }];
        group_key?: string | undefined;
        cmsData?: {
            group_keys: string[];
            logo: string;
            url: string;
        } | undefined;
    } | null>;
    activeDepositGiftGroupID: import("vue").ComputedRef<string | {
        currency: string;
        amount_cents: number;
    } | null>;
    activeDepositGiftMinDep: import("vue").ComputedRef<string | 0>;
    giftMatchInUserGroup: import("vue").ComputedRef<IGiftDeposit | undefined>;
    giftMatchInUserGroupID: import("vue").ComputedRef<string | {
        currency: string;
        amount_cents: number;
    } | null>;
    getDepositGiftGroupID: (gift: IGiftDeposit) => string | {
        currency: string;
        amount_cents: number;
    } | null;
    setActiveDepositGift: (value: IGiftDeposit | null) => void;
}, "setGifts" | "setAdditionalGifts" | "setDepositGiftsAll" | "setRegistrationGiftsAll" | "setFSGiftsAll" | "giftsStoreClear" | "setDepositInsuranceGift" | "setDisabledBonuses" | "setModifyGiftsConfig" | "setGiftsLoading" | "setDailyBonusConfig" | "getDepositGiftGroupID" | "setActiveDepositGift">>;
