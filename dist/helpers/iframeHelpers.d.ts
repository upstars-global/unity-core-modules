export declare function inIframe(): boolean;
export declare enum PostMessagesType {
    close = "close",
    redirect = "redirect",
    refresh_user = "refresh_user"
}
interface IPostMessagePayload {
    url?: string;
    deeplink?: string;
}
export declare function sendPostMessageToParent(messageType: PostMessagesType, payload: IPostMessagePayload, waitTime?: number): Promise<void>;
export {};
