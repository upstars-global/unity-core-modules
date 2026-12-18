import type { IPageItemCMS } from "../services/api/DTO/CMS";
import type { ILootbox, ILootboxesFileConfig, ILootboxItemConfig } from "../services/api/DTO/lootboxes";
export declare const useLootboxesStore: import("pinia").StoreDefinition<"lootboxes", Pick<{
    lootboxesList: import("vue").Ref<{
        created_at: string;
        currency: string;
        display: number;
        group_key: string;
        id: number;
        items: {
            weight: number;
            bonuses: {
                title: string;
                type: "freespins" | "bonus";
                attributes: {
                    field: string;
                    value: number | {
                        currency: import("..").Currencies;
                        amount_cents: number;
                    }[];
                }[];
                result_bonus: {
                    field: string;
                    value: number | {
                        currency: string;
                        amount_cents: number;
                    }[];
                }[];
            }[];
            id: number;
            prize: boolean;
        }[];
        stage: import("..").EnumLootboxState;
        strategy: string;
        title: string;
        valid_until: string;
    }[], ILootbox[] | {
        created_at: string;
        currency: string;
        display: number;
        group_key: string;
        id: number;
        items: {
            weight: number;
            bonuses: {
                title: string;
                type: "freespins" | "bonus";
                attributes: {
                    field: string;
                    value: number | {
                        currency: import("..").Currencies;
                        amount_cents: number;
                    }[];
                }[];
                result_bonus: {
                    field: string;
                    value: number | {
                        currency: string;
                        amount_cents: number;
                    }[];
                }[];
            }[];
            id: number;
            prize: boolean;
        }[];
        stage: import("..").EnumLootboxState;
        strategy: string;
        title: string;
        valid_until: string;
    }[]>;
    fakeIdPrizeWin: import("vue").Ref<number | undefined, number | undefined>;
    lootboxListIssued: import("vue").ComputedRef<ILootbox[]>;
    countActiveLootbox: import("vue").ComputedRef<number>;
    redeemableSpinInfo: import("vue").Ref<Record<string, unknown> | undefined, Record<string, unknown> | undefined>;
    userGroupForWheel: import("vue").ComputedRef<string | undefined>;
    getMockSegmentWheelUser: import("vue").ComputedRef<ILootboxItemConfig[]>;
    mockSectionsWheelConfigs: import("vue").Ref<{
        weight: number;
        bonuses: {
            title: string;
            type: "freespins" | "bonus";
            attributes: {
                field: string;
                value: number | {
                    currency: import("..").Currencies;
                    amount_cents: number;
                }[];
            }[];
            result_bonus: {
                field: string;
                value: number | {
                    currency: string;
                    amount_cents: number;
                }[];
            }[];
        }[];
        id: number;
        prize: boolean;
    }[], ILootboxesFileConfig | {
        weight: number;
        bonuses: {
            title: string;
            type: "freespins" | "bonus";
            attributes: {
                field: string;
                value: number | {
                    currency: import("..").Currencies;
                    amount_cents: number;
                }[];
            }[];
            result_bonus: {
                field: string;
                value: number | {
                    currency: string;
                    amount_cents: number;
                }[];
            }[];
        }[];
        id: number;
        prize: boolean;
    }[]>;
    mockSectionsWheelSegmentConfigs: import("vue").Ref<Record<string, ILootboxesFileConfig>, Record<string, ILootboxesFileConfig>>;
    pageContentByGroup: import("vue").Ref<IPageItemCMS | undefined, IPageItemCMS | undefined>;
    getRedeemableSpinInfo: import("vue").ComputedRef<any>;
    updateLootboxList: ({ data: newData }: {
        data: ILootbox;
    }) => void;
    clearLootboxesUserData: () => void;
    setMockSectionsWheelConfigs: (configs: ILootboxesFileConfig) => void;
    setMockSectionsWheelSegmentConfigs: (configs: Record<string, ILootboxesFileConfig>) => void;
    setPageContentByGroup: (content: IPageItemCMS) => void;
    setRedeemableSpinInfo: (info: Record<string, unknown>) => void;
}, "lootboxesList" | "fakeIdPrizeWin" | "redeemableSpinInfo" | "mockSectionsWheelConfigs" | "mockSectionsWheelSegmentConfigs" | "pageContentByGroup">, Pick<{
    lootboxesList: import("vue").Ref<{
        created_at: string;
        currency: string;
        display: number;
        group_key: string;
        id: number;
        items: {
            weight: number;
            bonuses: {
                title: string;
                type: "freespins" | "bonus";
                attributes: {
                    field: string;
                    value: number | {
                        currency: import("..").Currencies;
                        amount_cents: number;
                    }[];
                }[];
                result_bonus: {
                    field: string;
                    value: number | {
                        currency: string;
                        amount_cents: number;
                    }[];
                }[];
            }[];
            id: number;
            prize: boolean;
        }[];
        stage: import("..").EnumLootboxState;
        strategy: string;
        title: string;
        valid_until: string;
    }[], ILootbox[] | {
        created_at: string;
        currency: string;
        display: number;
        group_key: string;
        id: number;
        items: {
            weight: number;
            bonuses: {
                title: string;
                type: "freespins" | "bonus";
                attributes: {
                    field: string;
                    value: number | {
                        currency: import("..").Currencies;
                        amount_cents: number;
                    }[];
                }[];
                result_bonus: {
                    field: string;
                    value: number | {
                        currency: string;
                        amount_cents: number;
                    }[];
                }[];
            }[];
            id: number;
            prize: boolean;
        }[];
        stage: import("..").EnumLootboxState;
        strategy: string;
        title: string;
        valid_until: string;
    }[]>;
    fakeIdPrizeWin: import("vue").Ref<number | undefined, number | undefined>;
    lootboxListIssued: import("vue").ComputedRef<ILootbox[]>;
    countActiveLootbox: import("vue").ComputedRef<number>;
    redeemableSpinInfo: import("vue").Ref<Record<string, unknown> | undefined, Record<string, unknown> | undefined>;
    userGroupForWheel: import("vue").ComputedRef<string | undefined>;
    getMockSegmentWheelUser: import("vue").ComputedRef<ILootboxItemConfig[]>;
    mockSectionsWheelConfigs: import("vue").Ref<{
        weight: number;
        bonuses: {
            title: string;
            type: "freespins" | "bonus";
            attributes: {
                field: string;
                value: number | {
                    currency: import("..").Currencies;
                    amount_cents: number;
                }[];
            }[];
            result_bonus: {
                field: string;
                value: number | {
                    currency: string;
                    amount_cents: number;
                }[];
            }[];
        }[];
        id: number;
        prize: boolean;
    }[], ILootboxesFileConfig | {
        weight: number;
        bonuses: {
            title: string;
            type: "freespins" | "bonus";
            attributes: {
                field: string;
                value: number | {
                    currency: import("..").Currencies;
                    amount_cents: number;
                }[];
            }[];
            result_bonus: {
                field: string;
                value: number | {
                    currency: string;
                    amount_cents: number;
                }[];
            }[];
        }[];
        id: number;
        prize: boolean;
    }[]>;
    mockSectionsWheelSegmentConfigs: import("vue").Ref<Record<string, ILootboxesFileConfig>, Record<string, ILootboxesFileConfig>>;
    pageContentByGroup: import("vue").Ref<IPageItemCMS | undefined, IPageItemCMS | undefined>;
    getRedeemableSpinInfo: import("vue").ComputedRef<any>;
    updateLootboxList: ({ data: newData }: {
        data: ILootbox;
    }) => void;
    clearLootboxesUserData: () => void;
    setMockSectionsWheelConfigs: (configs: ILootboxesFileConfig) => void;
    setMockSectionsWheelSegmentConfigs: (configs: Record<string, ILootboxesFileConfig>) => void;
    setPageContentByGroup: (content: IPageItemCMS) => void;
    setRedeemableSpinInfo: (info: Record<string, unknown>) => void;
}, "lootboxListIssued" | "countActiveLootbox" | "userGroupForWheel" | "getMockSegmentWheelUser" | "getRedeemableSpinInfo">, Pick<{
    lootboxesList: import("vue").Ref<{
        created_at: string;
        currency: string;
        display: number;
        group_key: string;
        id: number;
        items: {
            weight: number;
            bonuses: {
                title: string;
                type: "freespins" | "bonus";
                attributes: {
                    field: string;
                    value: number | {
                        currency: import("..").Currencies;
                        amount_cents: number;
                    }[];
                }[];
                result_bonus: {
                    field: string;
                    value: number | {
                        currency: string;
                        amount_cents: number;
                    }[];
                }[];
            }[];
            id: number;
            prize: boolean;
        }[];
        stage: import("..").EnumLootboxState;
        strategy: string;
        title: string;
        valid_until: string;
    }[], ILootbox[] | {
        created_at: string;
        currency: string;
        display: number;
        group_key: string;
        id: number;
        items: {
            weight: number;
            bonuses: {
                title: string;
                type: "freespins" | "bonus";
                attributes: {
                    field: string;
                    value: number | {
                        currency: import("..").Currencies;
                        amount_cents: number;
                    }[];
                }[];
                result_bonus: {
                    field: string;
                    value: number | {
                        currency: string;
                        amount_cents: number;
                    }[];
                }[];
            }[];
            id: number;
            prize: boolean;
        }[];
        stage: import("..").EnumLootboxState;
        strategy: string;
        title: string;
        valid_until: string;
    }[]>;
    fakeIdPrizeWin: import("vue").Ref<number | undefined, number | undefined>;
    lootboxListIssued: import("vue").ComputedRef<ILootbox[]>;
    countActiveLootbox: import("vue").ComputedRef<number>;
    redeemableSpinInfo: import("vue").Ref<Record<string, unknown> | undefined, Record<string, unknown> | undefined>;
    userGroupForWheel: import("vue").ComputedRef<string | undefined>;
    getMockSegmentWheelUser: import("vue").ComputedRef<ILootboxItemConfig[]>;
    mockSectionsWheelConfigs: import("vue").Ref<{
        weight: number;
        bonuses: {
            title: string;
            type: "freespins" | "bonus";
            attributes: {
                field: string;
                value: number | {
                    currency: import("..").Currencies;
                    amount_cents: number;
                }[];
            }[];
            result_bonus: {
                field: string;
                value: number | {
                    currency: string;
                    amount_cents: number;
                }[];
            }[];
        }[];
        id: number;
        prize: boolean;
    }[], ILootboxesFileConfig | {
        weight: number;
        bonuses: {
            title: string;
            type: "freespins" | "bonus";
            attributes: {
                field: string;
                value: number | {
                    currency: import("..").Currencies;
                    amount_cents: number;
                }[];
            }[];
            result_bonus: {
                field: string;
                value: number | {
                    currency: string;
                    amount_cents: number;
                }[];
            }[];
        }[];
        id: number;
        prize: boolean;
    }[]>;
    mockSectionsWheelSegmentConfigs: import("vue").Ref<Record<string, ILootboxesFileConfig>, Record<string, ILootboxesFileConfig>>;
    pageContentByGroup: import("vue").Ref<IPageItemCMS | undefined, IPageItemCMS | undefined>;
    getRedeemableSpinInfo: import("vue").ComputedRef<any>;
    updateLootboxList: ({ data: newData }: {
        data: ILootbox;
    }) => void;
    clearLootboxesUserData: () => void;
    setMockSectionsWheelConfigs: (configs: ILootboxesFileConfig) => void;
    setMockSectionsWheelSegmentConfigs: (configs: Record<string, ILootboxesFileConfig>) => void;
    setPageContentByGroup: (content: IPageItemCMS) => void;
    setRedeemableSpinInfo: (info: Record<string, unknown>) => void;
}, "updateLootboxList" | "clearLootboxesUserData" | "setMockSectionsWheelConfigs" | "setMockSectionsWheelSegmentConfigs" | "setPageContentByGroup" | "setRedeemableSpinInfo">>;
