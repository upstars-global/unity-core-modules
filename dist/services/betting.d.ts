export declare function loadSocketConnection(user_id: string, locale: string): Promise<{
    token: import(".").IToken;
    channels: {
        channel: string;
        token: string;
    }[];
}>;
export declare function addBonusNotificationItem(type: string, id: string): Promise<void>;
