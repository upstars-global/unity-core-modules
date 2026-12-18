import type { ICurrentIP } from "../DTO/current-ip";
import type { PWAEvent } from "../DTO/PWAEvent";
interface IContactMessage {
    contact: {
        email: string;
        content: string;
    };
}
export declare function sendContactMessageReq(contact: IContactMessage): Promise<import("../http").HttpResponse<unknown>>;
export declare function fetchCurrentIPReq(): Promise<ICurrentIP | undefined>;
export declare function sendPWAEventReq(event: PWAEvent): Promise<unknown>;
export {};
