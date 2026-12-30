import type { BeforeInstallPromptEvent } from "../models/browser";
export declare const usePWA: import("pinia").StoreDefinition<"pwa", Pick<{
    isPWA: import("vue").Ref<boolean, boolean>;
    deferredPWAPrompt: import("vue").Ref<{
        prompt: () => Promise<void>;
        userChoice: {
            then: <TResult1 = {
                outcome: "accepted" | "dismissed";
                platform: string;
            }, TResult2 = never>(onfulfilled?: ((value: {
                outcome: "accepted" | "dismissed";
                platform: string;
            }) => TResult1 | PromiseLike<TResult1>) | null | undefined, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null | undefined) => Promise<TResult1 | TResult2>;
            catch: <TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | null | undefined) => Promise<{
                outcome: "accepted" | "dismissed";
                platform: string;
            } | TResult>;
            finally: (onfinally?: (() => void) | null | undefined) => Promise<{
                outcome: "accepted" | "dismissed";
                platform: string;
            }>;
            readonly [Symbol.toStringTag]: string;
        };
        readonly bubbles: boolean;
        cancelBubble: boolean;
        readonly cancelable: boolean;
        readonly composed: boolean;
        readonly currentTarget: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly defaultPrevented: boolean;
        readonly eventPhase: number;
        readonly isTrusted: boolean;
        returnValue: boolean;
        readonly srcElement: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly target: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly timeStamp: DOMHighResTimeStamp;
        readonly type: string;
        composedPath: () => EventTarget[];
        initEvent: (type: string, bubbles?: boolean, cancelable?: boolean) => void;
        preventDefault: () => void;
        stopImmediatePropagation: () => void;
        stopPropagation: () => void;
        readonly NONE: 0;
        readonly CAPTURING_PHASE: 1;
        readonly AT_TARGET: 2;
        readonly BUBBLING_PHASE: 3;
    } | null, BeforeInstallPromptEvent | {
        prompt: () => Promise<void>;
        userChoice: {
            then: <TResult1 = {
                outcome: "accepted" | "dismissed";
                platform: string;
            }, TResult2 = never>(onfulfilled?: ((value: {
                outcome: "accepted" | "dismissed";
                platform: string;
            }) => TResult1 | PromiseLike<TResult1>) | null | undefined, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null | undefined) => Promise<TResult1 | TResult2>;
            catch: <TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | null | undefined) => Promise<{
                outcome: "accepted" | "dismissed";
                platform: string;
            } | TResult>;
            finally: (onfinally?: (() => void) | null | undefined) => Promise<{
                outcome: "accepted" | "dismissed";
                platform: string;
            }>;
            readonly [Symbol.toStringTag]: string;
        };
        readonly bubbles: boolean;
        cancelBubble: boolean;
        readonly cancelable: boolean;
        readonly composed: boolean;
        readonly currentTarget: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly defaultPrevented: boolean;
        readonly eventPhase: number;
        readonly isTrusted: boolean;
        returnValue: boolean;
        readonly srcElement: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly target: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly timeStamp: DOMHighResTimeStamp;
        readonly type: string;
        composedPath: () => EventTarget[];
        initEvent: (type: string, bubbles?: boolean, cancelable?: boolean) => void;
        preventDefault: () => void;
        stopImmediatePropagation: () => void;
        stopPropagation: () => void;
        readonly NONE: 0;
        readonly CAPTURING_PHASE: 1;
        readonly AT_TARGET: 2;
        readonly BUBBLING_PHASE: 3;
    } | null>;
    showPwaInfo: import("vue").Ref<boolean, boolean>;
    setDeferredPWAPrompt: (event: BeforeInstallPromptEvent) => void;
    setShowPwaInfo: (value: boolean) => void;
    setIsPWA: (value?: boolean) => void;
}, "isPWA" | "deferredPWAPrompt" | "showPwaInfo">, Pick<{
    isPWA: import("vue").Ref<boolean, boolean>;
    deferredPWAPrompt: import("vue").Ref<{
        prompt: () => Promise<void>;
        userChoice: {
            then: <TResult1 = {
                outcome: "accepted" | "dismissed";
                platform: string;
            }, TResult2 = never>(onfulfilled?: ((value: {
                outcome: "accepted" | "dismissed";
                platform: string;
            }) => TResult1 | PromiseLike<TResult1>) | null | undefined, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null | undefined) => Promise<TResult1 | TResult2>;
            catch: <TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | null | undefined) => Promise<{
                outcome: "accepted" | "dismissed";
                platform: string;
            } | TResult>;
            finally: (onfinally?: (() => void) | null | undefined) => Promise<{
                outcome: "accepted" | "dismissed";
                platform: string;
            }>;
            readonly [Symbol.toStringTag]: string;
        };
        readonly bubbles: boolean;
        cancelBubble: boolean;
        readonly cancelable: boolean;
        readonly composed: boolean;
        readonly currentTarget: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly defaultPrevented: boolean;
        readonly eventPhase: number;
        readonly isTrusted: boolean;
        returnValue: boolean;
        readonly srcElement: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly target: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly timeStamp: DOMHighResTimeStamp;
        readonly type: string;
        composedPath: () => EventTarget[];
        initEvent: (type: string, bubbles?: boolean, cancelable?: boolean) => void;
        preventDefault: () => void;
        stopImmediatePropagation: () => void;
        stopPropagation: () => void;
        readonly NONE: 0;
        readonly CAPTURING_PHASE: 1;
        readonly AT_TARGET: 2;
        readonly BUBBLING_PHASE: 3;
    } | null, BeforeInstallPromptEvent | {
        prompt: () => Promise<void>;
        userChoice: {
            then: <TResult1 = {
                outcome: "accepted" | "dismissed";
                platform: string;
            }, TResult2 = never>(onfulfilled?: ((value: {
                outcome: "accepted" | "dismissed";
                platform: string;
            }) => TResult1 | PromiseLike<TResult1>) | null | undefined, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null | undefined) => Promise<TResult1 | TResult2>;
            catch: <TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | null | undefined) => Promise<{
                outcome: "accepted" | "dismissed";
                platform: string;
            } | TResult>;
            finally: (onfinally?: (() => void) | null | undefined) => Promise<{
                outcome: "accepted" | "dismissed";
                platform: string;
            }>;
            readonly [Symbol.toStringTag]: string;
        };
        readonly bubbles: boolean;
        cancelBubble: boolean;
        readonly cancelable: boolean;
        readonly composed: boolean;
        readonly currentTarget: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly defaultPrevented: boolean;
        readonly eventPhase: number;
        readonly isTrusted: boolean;
        returnValue: boolean;
        readonly srcElement: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly target: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly timeStamp: DOMHighResTimeStamp;
        readonly type: string;
        composedPath: () => EventTarget[];
        initEvent: (type: string, bubbles?: boolean, cancelable?: boolean) => void;
        preventDefault: () => void;
        stopImmediatePropagation: () => void;
        stopPropagation: () => void;
        readonly NONE: 0;
        readonly CAPTURING_PHASE: 1;
        readonly AT_TARGET: 2;
        readonly BUBBLING_PHASE: 3;
    } | null>;
    showPwaInfo: import("vue").Ref<boolean, boolean>;
    setDeferredPWAPrompt: (event: BeforeInstallPromptEvent) => void;
    setShowPwaInfo: (value: boolean) => void;
    setIsPWA: (value?: boolean) => void;
}, never>, Pick<{
    isPWA: import("vue").Ref<boolean, boolean>;
    deferredPWAPrompt: import("vue").Ref<{
        prompt: () => Promise<void>;
        userChoice: {
            then: <TResult1 = {
                outcome: "accepted" | "dismissed";
                platform: string;
            }, TResult2 = never>(onfulfilled?: ((value: {
                outcome: "accepted" | "dismissed";
                platform: string;
            }) => TResult1 | PromiseLike<TResult1>) | null | undefined, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null | undefined) => Promise<TResult1 | TResult2>;
            catch: <TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | null | undefined) => Promise<{
                outcome: "accepted" | "dismissed";
                platform: string;
            } | TResult>;
            finally: (onfinally?: (() => void) | null | undefined) => Promise<{
                outcome: "accepted" | "dismissed";
                platform: string;
            }>;
            readonly [Symbol.toStringTag]: string;
        };
        readonly bubbles: boolean;
        cancelBubble: boolean;
        readonly cancelable: boolean;
        readonly composed: boolean;
        readonly currentTarget: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly defaultPrevented: boolean;
        readonly eventPhase: number;
        readonly isTrusted: boolean;
        returnValue: boolean;
        readonly srcElement: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly target: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly timeStamp: DOMHighResTimeStamp;
        readonly type: string;
        composedPath: () => EventTarget[];
        initEvent: (type: string, bubbles?: boolean, cancelable?: boolean) => void;
        preventDefault: () => void;
        stopImmediatePropagation: () => void;
        stopPropagation: () => void;
        readonly NONE: 0;
        readonly CAPTURING_PHASE: 1;
        readonly AT_TARGET: 2;
        readonly BUBBLING_PHASE: 3;
    } | null, BeforeInstallPromptEvent | {
        prompt: () => Promise<void>;
        userChoice: {
            then: <TResult1 = {
                outcome: "accepted" | "dismissed";
                platform: string;
            }, TResult2 = never>(onfulfilled?: ((value: {
                outcome: "accepted" | "dismissed";
                platform: string;
            }) => TResult1 | PromiseLike<TResult1>) | null | undefined, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null | undefined) => Promise<TResult1 | TResult2>;
            catch: <TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | null | undefined) => Promise<{
                outcome: "accepted" | "dismissed";
                platform: string;
            } | TResult>;
            finally: (onfinally?: (() => void) | null | undefined) => Promise<{
                outcome: "accepted" | "dismissed";
                platform: string;
            }>;
            readonly [Symbol.toStringTag]: string;
        };
        readonly bubbles: boolean;
        cancelBubble: boolean;
        readonly cancelable: boolean;
        readonly composed: boolean;
        readonly currentTarget: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly defaultPrevented: boolean;
        readonly eventPhase: number;
        readonly isTrusted: boolean;
        returnValue: boolean;
        readonly srcElement: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly target: {
            addEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean) => void;
            dispatchEvent: (event: Event) => boolean;
            removeEventListener: (type: string, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean) => void;
        } | null;
        readonly timeStamp: DOMHighResTimeStamp;
        readonly type: string;
        composedPath: () => EventTarget[];
        initEvent: (type: string, bubbles?: boolean, cancelable?: boolean) => void;
        preventDefault: () => void;
        stopImmediatePropagation: () => void;
        stopPropagation: () => void;
        readonly NONE: 0;
        readonly CAPTURING_PHASE: 1;
        readonly AT_TARGET: 2;
        readonly BUBBLING_PHASE: 3;
    } | null>;
    showPwaInfo: import("vue").Ref<boolean, boolean>;
    setDeferredPWAPrompt: (event: BeforeInstallPromptEvent) => void;
    setShowPwaInfo: (value: boolean) => void;
    setIsPWA: (value?: boolean) => void;
}, "setDeferredPWAPrompt" | "setShowPwaInfo" | "setIsPWA">>;
