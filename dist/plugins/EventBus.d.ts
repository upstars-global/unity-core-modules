import type { App } from "vue";
type EventCallback = (...args: never[]) => unknown;
declare class EventBusWrapper {
    private emitter;
    constructor();
    $on(event: string, callback: EventCallback): void;
    $off(event: string, callback: EventCallback): void;
    $emit(event: string, ...args: unknown[]): void;
    $once(event: string, callback: EventCallback): void;
}
export declare const EventBus: EventBusWrapper;
export declare const BUS_EVENTS: {
    GAME_FRAME_LOADED: string;
    ADVENTURE_CALENDAR_SET_INDEX: string;
    CHAT_SUPPORT_TOGGLE: string;
    AUTH_ERROR: string;
    MAINTENANCE_MODE: string;
    CF_CHALLENGE_REQUIRED: string;
};
export declare const eventBusPlugin: {
    install(app: App): void;
};
export {};
