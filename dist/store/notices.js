import { defineStore, storeToRefs } from "pinia";
import { v4 } from "uuid";
import { ref, computed } from "vue";
import { IndexedDBEvents } from "../controllers/indexedDB/consts.js";
import { useNotificationDB } from "../controllers/indexedDB/notificationsDB.js";
import { getUnityConfig } from "../core/registry.js";
import { isServer } from "../helpers/ssrHelpers.js";
import { WSNotificationName } from "../models/WSnotices.js";
import { GiftState } from "../services/api/DTO/gifts.js";
import { useUserStatuses } from "./user/userStatuses.js";
const useNoticesStore = defineStore("notices", () => {
  const { notificationDB } = useNotificationDB();
  const { getUserGroups } = storeToRefs(useUserStatuses());
  const headerNotices = ref([]);
  const notifications = ref([]);
  const enabledNotices = computed(() => {
    return getUserGroups.value.some((group) => {
      return getUnityConfig("userStatuses").enabledNoticesGroupIds.includes(Number(group));
    });
  });
  if (!isServer) {
    notificationDB?.getAllData().then((data) => {
      notifications.value = data || [];
    });
    if (notificationDB?.eventTarget.addEventListener) {
      notificationDB?.eventTarget.addEventListener(IndexedDBEvents.deleteData, () => {
        notificationDB?.getAllData().then((data) => {
          notifications.value = data || [];
        });
      });
    }
  }
  function addHeaderNoticeConfig(noticeConfig) {
    const newState = headerNotices.value.filter(({ id }) => {
      return id !== noticeConfig.id;
    });
    headerNotices.value = [...newState, noticeConfig];
  }
  function deleteHeaderNotice(idNotice) {
    const newState = headerNotices.value.filter(({ id }) => {
      return id !== idNotice;
    });
    headerNotices.value = [...newState];
  }
  function addRealTimeNotification({ data }, type) {
    if (getUnityConfig("notices").eventsHandlers[type]) {
      const { excludeNotificationTitles } = getUnityConfig("gifts");
      const hasExcludedTitle = excludeNotificationTitles.some((title) => data.title?.includes(title));
      if (hasExcludedTitle) {
        return;
      }
      if (data.stage !== GiftState.issued && (type === WSNotificationName.BONUSES_CHANGES || type === WSNotificationName.FREESPINS_CHANGES)) {
        return;
      }
      const dataWithId = {
        ...data,
        id: v4()
      };
      notifications.value = [...notifications.value, { ...dataWithId, type }];
      notificationDB?.saveData(dataWithId.id, { ...data, type });
    }
  }
  const getAllNotifications = computed(() => {
    return notifications.value.map((notice) => {
      const handler = getUnityConfig("notices").eventsHandlers[notice.type];
      if (handler) {
        return handler(notice);
      }
    }).filter((item) => item);
  });
  function deleteNotification(noticeId) {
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
    clearUserNotification
  };
});
export {
  useNoticesStore
};
//# sourceMappingURL=notices.js.map
