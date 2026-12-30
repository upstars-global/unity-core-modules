import { defineStore } from "pinia";
import { ref, computed } from "vue";
const useSmarticoInboxStore = defineStore("smarticoInbox", () => {
  const inboxMessages = ref([]);
  const inboxMessageBodies = ref({});
  const inboxUnreadCount = ref(0);
  const inboxHasMore = ref(false);
  const isLoadingMore = ref(false);
  const isMessagesLoading = ref(false);
  const isBodiesLoading = ref(false);
  const inboxReadFilter = ref("all");
  const getInboxMessages = computed(() => inboxMessages.value);
  const getInboxUnreadCount = computed(() => inboxUnreadCount.value);
  const getInboxHasMore = computed(() => inboxHasMore.value);
  const getInboxReadFilter = computed(() => inboxReadFilter.value);
  function setInboxMessages(messages) {
    inboxMessages.value = messages;
  }
  function getInboxMessageBody(messageGuid) {
    return inboxMessageBodies.value[messageGuid];
  }
  function setInboxMessageBody(messageGuid, body) {
    inboxMessageBodies.value = {
      ...inboxMessageBodies.value,
      [messageGuid]: body
    };
  }
  function setInboxMessageAsRead(messageGuid) {
    const message = inboxMessages.value.find(({ message_guid }) => {
      return message_guid === messageGuid;
    });
    if (message) {
      message.read = true;
    }
  }
  function setInboxUnreadCount(unreadCount) {
    inboxUnreadCount.value = unreadCount;
  }
  function setInboxHasMore(hasMore) {
    inboxHasMore.value = hasMore;
  }
  function setIsLoadingMore(value) {
    isLoadingMore.value = value;
  }
  function setIsMessagesLoading(value) {
    isMessagesLoading.value = value;
  }
  function setIsBodiesLoading(value) {
    isBodiesLoading.value = value;
  }
  function setInboxReadFilter(filter) {
    inboxReadFilter.value = filter;
  }
  function clearInboxUserData() {
    inboxMessages.value = [];
    inboxMessageBodies.value = {};
    inboxUnreadCount.value = 0;
    inboxHasMore.value = false;
    isLoadingMore.value = false;
    isMessagesLoading.value = false;
    isBodiesLoading.value = false;
    inboxReadFilter.value = "all";
  }
  return {
    inboxMessages,
    inboxMessageBodies,
    inboxUnreadCount,
    inboxHasMore,
    isLoadingMore,
    isMessagesLoading,
    isBodiesLoading,
    inboxReadFilter,
    getInboxMessages,
    getInboxMessageBody,
    getInboxUnreadCount,
    getInboxHasMore,
    getInboxReadFilter,
    setInboxMessages,
    setInboxMessageBody,
    setInboxMessageAsRead,
    setInboxUnreadCount,
    setInboxHasMore,
    setIsLoadingMore,
    setIsMessagesLoading,
    setIsBodiesLoading,
    setInboxReadFilter,
    clearInboxUserData
  };
});
export {
  useSmarticoInboxStore
};
//# sourceMappingURL=smarticoInbox.js.map
