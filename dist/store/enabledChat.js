import { defineStore } from "pinia";
import { computed } from "vue";
import { useLevelsStore } from "./levels/levelsStore.js";
const RESERVE_CHAT_GROUP_ID = "reserve_chat";
const CHAT_LIVECHAT = "liveChat";
const DEFAULT_CHAT = "freshChat";
const RESERVE_CHAT = CHAT_LIVECHAT;
const useEnabledChatStore = defineStore("enabledChatStore", () => {
  const enabledChat = computed(() => {
    const levelsStore = useLevelsStore();
    if (levelsStore.groups.length) {
      const isEnableReserveChat = levelsStore.groups.find(({ id }) => {
        return id === RESERVE_CHAT_GROUP_ID;
      });
      return isEnableReserveChat?.writable ? RESERVE_CHAT : DEFAULT_CHAT;
    }
    return null;
  });
  return {
    enabledChat
  };
});
export {
  CHAT_LIVECHAT,
  DEFAULT_CHAT,
  RESERVE_CHAT,
  useEnabledChatStore
};
//# sourceMappingURL=enabledChat.js.map
