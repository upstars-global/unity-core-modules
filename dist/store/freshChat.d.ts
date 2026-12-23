interface ISanitizedUserData {
    externalId: string;
    email?: string;
    firstName?: string | null | undefined;
    lastName?: string | null | undefined;
    phone?: string;
}
interface IFreshChatData {
    pending: unknown;
    restoreId: unknown;
    externalId?: string;
    widgetUuid: string;
    token: string;
}
export declare const useFreshChatStore: import("pinia").StoreDefinition<"freshchatStore", Pick<{
    getMessagesCount: import("vue").ComputedRef<number>;
    setNewMessageCount: (count: number) => void;
    userData: import("vue").ComputedRef<ISanitizedUserData | null>;
    freshChatData: import("vue").ComputedRef<IFreshChatData>;
}, never>, Pick<{
    getMessagesCount: import("vue").ComputedRef<number>;
    setNewMessageCount: (count: number) => void;
    userData: import("vue").ComputedRef<ISanitizedUserData | null>;
    freshChatData: import("vue").ComputedRef<IFreshChatData>;
}, "getMessagesCount" | "userData" | "freshChatData">, Pick<{
    getMessagesCount: import("vue").ComputedRef<number>;
    setNewMessageCount: (count: number) => void;
    userData: import("vue").ComputedRef<ISanitizedUserData | null>;
    freshChatData: import("vue").ComputedRef<IFreshChatData>;
}, "setNewMessageCount">>;
export {};
