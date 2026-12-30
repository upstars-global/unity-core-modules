import type { TInboxMessage, TInboxMessageBody } from "../models/smarticoInbox";
export declare function useSmarticoInboxController(): {
    reportImpression: (messageGuid: string) => void;
    reportClick: (messageGuid: string, action: string) => void;
    initialize: () => Promise<void>;
    ensureMessageBodies: (messages: TInboxMessage[]) => Promise<void>;
    prepareMessage: (message: TInboxMessage) => Promise<TInboxMessageBody | undefined>;
    loadMessageBody: (messageGuid: string) => Promise<TInboxMessageBody>;
    loadMessageBodies: (messages?: TInboxMessage[]) => Promise<TInboxMessageBody[]>;
    loadMessages: (subscribe?: boolean) => Promise<void>;
    loadMore: (from: number) => Promise<TInboxMessage[] | undefined>;
    markAsRead: (message: TInboxMessage) => Promise<void>;
    markAllAsRead: () => Promise<void>;
    setNewMessageHandler: (handler?: (message: TInboxMessage, body: TInboxMessageBody) => void) => void;
    toggleReadFilter: () => Promise<void>;
    reset: () => void;
};
