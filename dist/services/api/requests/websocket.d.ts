import { IToken } from "../DTO/websocketDTO";
export declare function loadWebsocketTokenReq(): Promise<IToken>;
export declare function loadWebsocketAuthorizeReq(client: string, locale: string): Promise<{
    channel: string;
    token: string;
}[]>;
