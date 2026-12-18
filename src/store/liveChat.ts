import { defineStore } from "pinia";
import { computed, ref } from "vue";

export interface ChatMessage {
    timestamp: number;
    [key: string]: unknown;
}

export const useLivechatStore = defineStore("livechatStore", () => {
    const openChat = ref(false);
    const messages = ref<ChatMessage[]>([]);
    const newMessagesCount = ref(0);

    const getNewMessagesCount = computed(() => {
        return newMessagesCount.value;
    });

    const getOpenChat = computed(() => {
        return openChat.value;
    });

    function setOpenChat() {
        openChat.value = true;
    }

    function setMessage(message: ChatMessage) {
        messages.value.push(message);
        const lastOpen = localStorage.getItem("lastOpen");
        if (!lastOpen || message.timestamp > Number(lastOpen)) {
            newMessagesCount.value++;
        }
    }

    function resetMessageCount() {
        newMessagesCount.value = 0;
    }

    function setChatOpen() {
        newMessagesCount.value = 0;
        localStorage.setItem("lastOpen", String(Date.now()));
    }

    function resetOpenChat() {
        openChat.value = false;
    }

    return {
        getNewMessagesCount,
        getOpenChat,
        setOpenChat,
        setMessage,
        resetMessageCount,
        setChatOpen,
        resetOpenChat,
    };
});
