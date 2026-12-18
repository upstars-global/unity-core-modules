export interface ChatMessage {
    timestamp: number;
    [key: string]: unknown;
}
export declare const useLivechatStore: import("pinia").StoreDefinition<"livechatStore", Pick<{
    getNewMessagesCount: import("vue").ComputedRef<number>;
    getOpenChat: import("vue").ComputedRef<boolean>;
    setOpenChat: () => void;
    setMessage: (message: ChatMessage) => void;
    resetMessageCount: () => void;
    setChatOpen: () => void;
    resetOpenChat: () => void;
}, never>, Pick<{
    getNewMessagesCount: import("vue").ComputedRef<number>;
    getOpenChat: import("vue").ComputedRef<boolean>;
    setOpenChat: () => void;
    setMessage: (message: ChatMessage) => void;
    resetMessageCount: () => void;
    setChatOpen: () => void;
    resetOpenChat: () => void;
}, "getNewMessagesCount" | "getOpenChat">, Pick<{
    getNewMessagesCount: import("vue").ComputedRef<number>;
    getOpenChat: import("vue").ComputedRef<boolean>;
    setOpenChat: () => void;
    setMessage: (message: ChatMessage) => void;
    resetMessageCount: () => void;
    setChatOpen: () => void;
    resetOpenChat: () => void;
}, "setOpenChat" | "setMessage" | "resetMessageCount" | "setChatOpen" | "resetOpenChat">>;
