// @ts-expect-error -- TS2307: Cannot find module '@helpers/generateNotifications' or its corresponding type declarations.
import { eventsHandlers } from "@helpers/generateNotifications";
import { defineStore, storeToRefs } from "pinia";
import { v4 as uuid } from "uuid";
import { computed, ref } from "vue";

import { IndexedDBEvents } from "../controllers/indexedDB/consts";
import { useNotificationDB } from "../controllers/indexedDB/notificationsDB";
import { getUnityConfig } from "../core/registry";
import { isServer } from "../helpers/ssrHelpers";
import type { UserGroup } from "../models/user";
import type {
    IConfigNotice,
    INotification,
} from "../models/WSnotices";
import {
    WSBettingNotificationName,
    WSNotificationName,
} from "../models/WSnotices";
import { GiftState } from "../services/api/DTO/gifts";
import { useUserStatuses } from "./user/userStatuses";

const { notificationDB } = useNotificationDB();

export const useNoticesStore = defineStore("notices", () => {
    const { getUserGroups } = storeToRefs(useUserStatuses());

    const headerNotices = ref<IConfigNotice[]>([]);
    const notifications = ref<INotification[]>([]);

    const enabledNotices = computed(() => {
        return getUserGroups.value.some((group: UserGroup) => {
            return getUnityConfig("userStatuses").enabledNoticesGroupIds.includes(Number(group));
        });
    });

    if (!isServer) {
        notificationDB?.getAllData().then((data) => {
            notifications.value = data || [];
        });
        if (notificationDB?.eventTarget.addEventListener) {
            notificationDB?.eventTarget
                .addEventListener(IndexedDBEvents.deleteData, () => {
                    notificationDB?.getAllData().then((data) => {
                        notifications.value = data || [];
                    });
                });
        }
    }

    function addHeaderNoticeConfig(noticeConfig: IConfigNotice): void {
        const newState = headerNotices.value.filter(({ id }) => {
            return id !== noticeConfig.id;
        });
        headerNotices.value = [ ...newState, noticeConfig ];
    }

    function deleteHeaderNotice(idNotice: string): void {
        const newState = headerNotices.value.filter(({ id }) => {
            return id !== idNotice;
        });
        headerNotices.value = [ ...newState ];
    }

    function addRealTimeNotification(
        { data }: { data: INotification & { stage?: GiftState } },
        type: WSNotificationName | WSBettingNotificationName,
    ): void {
        if (eventsHandlers[type]) {
            const { excludeNotificationTitles } = getUnityConfig("gifts");
            const hasExcludedTitle = excludeNotificationTitles.some((title) => data.title?.includes(title));

            if (hasExcludedTitle) {
                return;
            }

            if (
                data.stage !== GiftState.issued &&
                (
                    type === WSNotificationName.BONUSES_CHANGES ||
                    type === WSNotificationName.FREESPINS_CHANGES
                )
            ) {
                return;
            }

            const dataWithId = {
                ...data,
                id: uuid(),
            };

            notifications.value = [ ...notifications.value, { ...dataWithId, type } ];
            notificationDB?.saveData(dataWithId.id, { ...data, type });
        }
    }

    const getAllNotifications = computed(() => {
        return notifications.value.map((notice: INotification) => {
            if (eventsHandlers[notice.type]) {
                return eventsHandlers[notice.type](notice);
            }
        }).filter((item) => item);
    });

    function deleteNotification(noticeId: string): void {
        notifications.value = notifications.value.filter(({ id }) => {
            return id !== noticeId;
        });
        notificationDB?.deleteData(noticeId);
    }

    function clearUserNotification() {
        notifications.value = [];
        notificationDB?.clearAllData();
    }

    return {
        enabledNotices,

        headerNotices,
        notifications,
        getAllNotifications,

        addHeaderNoticeConfig,
        deleteHeaderNotice,

        addRealTimeNotification,
        deleteNotification,
        clearUserNotification,
    };
});
