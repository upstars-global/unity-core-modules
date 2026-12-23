import type { IConfigNotice, INotification } from "../models/WSnotices";
import { WSBettingNotificationName, WSNotificationName } from "../models/WSnotices";
import { GiftState } from "../services/api/DTO/gifts";
export declare const useNoticesStore: import("pinia").StoreDefinition<"notices", Pick<{
    enabledNotices: import("vue").ComputedRef<boolean>;
    headerNotices: import("vue").Ref<{
        id: string;
        message: import("vue-i18n").TranslateResult;
        closeBtn: boolean;
        icon?: boolean | undefined;
        link: {
            text: import("vue-i18n").TranslateResult;
            fn: unknown;
        };
    }[], IConfigNotice[] | {
        id: string;
        message: import("vue-i18n").TranslateResult;
        closeBtn: boolean;
        icon?: boolean | undefined;
        link: {
            text: import("vue-i18n").TranslateResult;
            fn: unknown;
        };
    }[]>;
    notifications: import("vue").Ref<{
        id: string | number;
        type: WSNotificationName | WSBettingNotificationName;
        identifier?: number | undefined;
        title?: string | undefined;
        text?: string | undefined;
        content?: {
            title?: string | undefined;
            button?: {
                title: string;
                toName?: string | undefined;
                path?: string | undefined;
            } | undefined;
            link?: string | undefined;
            icon?: string | undefined;
        } | undefined;
    }[], INotification[] | {
        id: string | number;
        type: WSNotificationName | WSBettingNotificationName;
        identifier?: number | undefined;
        title?: string | undefined;
        text?: string | undefined;
        content?: {
            title?: string | undefined;
            button?: {
                title: string;
                toName?: string | undefined;
                path?: string | undefined;
            } | undefined;
            link?: string | undefined;
            icon?: string | undefined;
        } | undefined;
    }[]>;
    getAllNotifications: import("vue").ComputedRef<unknown[]>;
    addHeaderNoticeConfig: (noticeConfig: IConfigNotice) => void;
    deleteHeaderNotice: (idNotice: string) => void;
    addRealTimeNotification: ({ data }: {
        data: INotification & {
            stage?: GiftState;
        };
    }, type: WSNotificationName | WSBettingNotificationName) => void;
    deleteNotification: (noticeId: string) => void;
    clearUserNotification: () => void;
}, "notifications" | "headerNotices">, Pick<{
    enabledNotices: import("vue").ComputedRef<boolean>;
    headerNotices: import("vue").Ref<{
        id: string;
        message: import("vue-i18n").TranslateResult;
        closeBtn: boolean;
        icon?: boolean | undefined;
        link: {
            text: import("vue-i18n").TranslateResult;
            fn: unknown;
        };
    }[], IConfigNotice[] | {
        id: string;
        message: import("vue-i18n").TranslateResult;
        closeBtn: boolean;
        icon?: boolean | undefined;
        link: {
            text: import("vue-i18n").TranslateResult;
            fn: unknown;
        };
    }[]>;
    notifications: import("vue").Ref<{
        id: string | number;
        type: WSNotificationName | WSBettingNotificationName;
        identifier?: number | undefined;
        title?: string | undefined;
        text?: string | undefined;
        content?: {
            title?: string | undefined;
            button?: {
                title: string;
                toName?: string | undefined;
                path?: string | undefined;
            } | undefined;
            link?: string | undefined;
            icon?: string | undefined;
        } | undefined;
    }[], INotification[] | {
        id: string | number;
        type: WSNotificationName | WSBettingNotificationName;
        identifier?: number | undefined;
        title?: string | undefined;
        text?: string | undefined;
        content?: {
            title?: string | undefined;
            button?: {
                title: string;
                toName?: string | undefined;
                path?: string | undefined;
            } | undefined;
            link?: string | undefined;
            icon?: string | undefined;
        } | undefined;
    }[]>;
    getAllNotifications: import("vue").ComputedRef<unknown[]>;
    addHeaderNoticeConfig: (noticeConfig: IConfigNotice) => void;
    deleteHeaderNotice: (idNotice: string) => void;
    addRealTimeNotification: ({ data }: {
        data: INotification & {
            stage?: GiftState;
        };
    }, type: WSNotificationName | WSBettingNotificationName) => void;
    deleteNotification: (noticeId: string) => void;
    clearUserNotification: () => void;
}, "enabledNotices" | "getAllNotifications">, Pick<{
    enabledNotices: import("vue").ComputedRef<boolean>;
    headerNotices: import("vue").Ref<{
        id: string;
        message: import("vue-i18n").TranslateResult;
        closeBtn: boolean;
        icon?: boolean | undefined;
        link: {
            text: import("vue-i18n").TranslateResult;
            fn: unknown;
        };
    }[], IConfigNotice[] | {
        id: string;
        message: import("vue-i18n").TranslateResult;
        closeBtn: boolean;
        icon?: boolean | undefined;
        link: {
            text: import("vue-i18n").TranslateResult;
            fn: unknown;
        };
    }[]>;
    notifications: import("vue").Ref<{
        id: string | number;
        type: WSNotificationName | WSBettingNotificationName;
        identifier?: number | undefined;
        title?: string | undefined;
        text?: string | undefined;
        content?: {
            title?: string | undefined;
            button?: {
                title: string;
                toName?: string | undefined;
                path?: string | undefined;
            } | undefined;
            link?: string | undefined;
            icon?: string | undefined;
        } | undefined;
    }[], INotification[] | {
        id: string | number;
        type: WSNotificationName | WSBettingNotificationName;
        identifier?: number | undefined;
        title?: string | undefined;
        text?: string | undefined;
        content?: {
            title?: string | undefined;
            button?: {
                title: string;
                toName?: string | undefined;
                path?: string | undefined;
            } | undefined;
            link?: string | undefined;
            icon?: string | undefined;
        } | undefined;
    }[]>;
    getAllNotifications: import("vue").ComputedRef<unknown[]>;
    addHeaderNoticeConfig: (noticeConfig: IConfigNotice) => void;
    deleteHeaderNotice: (idNotice: string) => void;
    addRealTimeNotification: ({ data }: {
        data: INotification & {
            stage?: GiftState;
        };
    }, type: WSNotificationName | WSBettingNotificationName) => void;
    deleteNotification: (noticeId: string) => void;
    clearUserNotification: () => void;
}, "addHeaderNoticeConfig" | "deleteHeaderNotice" | "addRealTimeNotification" | "deleteNotification" | "clearUserNotification">>;
