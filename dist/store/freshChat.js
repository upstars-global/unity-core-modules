import { defineStore, storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { getUnityConfig } from "../core/registry.js";
import { useUserInfo } from "./user/userInfo.js";
const useFreshChatStore = defineStore("freshchatStore", () => {
  const { project, freshChat } = getUnityConfig("app");
  const newMessagesCount = ref(0);
  const getMessagesCount = computed(() => {
    return newMessagesCount.value;
  });
  function setNewMessageCount(count) {
    newMessagesCount.value = count;
  }
  const { getUserInfo: userInfo } = storeToRefs(useUserInfo());
  const userData = computed(() => {
    const { id, mobile_phone, email, first_name, last_name } = userInfo.value;
    if (id) {
      return {
        externalId: `${project}-${id}`,
        email,
        firstName: first_name,
        lastName: last_name,
        phone: mobile_phone
      };
    }
    return null;
  });
  const freshChatData = computed(() => {
    const {
      getFreshChatRestoreId: restoreId,
      getFreshChatRestoreIdLoaded: restoreIdLoaded,
      getDataIsLoaded: isLoaded
    } = storeToRefs(useUserInfo());
    const externalId = userInfo.value.id;
    return {
      token: freshChat.token,
      widgetUuid: freshChat.widgetUuid,
      // restore have no impact without externalId
      restoreId: externalId ? restoreId.value : void 0,
      // externalId cause generating new restoreId, so we need wait initializing
      // our saved restoreId to prevent overriding
      externalId: restoreIdLoaded.value && externalId ? `${project}-${externalId}` : null,
      ...userData.value || {},
      pending: isLoaded.value && !restoreIdLoaded.value
    };
  });
  return {
    getMessagesCount,
    setNewMessageCount,
    userData,
    freshChatData
  };
});
export {
  useFreshChatStore
};
//# sourceMappingURL=freshChat.js.map
