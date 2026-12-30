/** `beforeinstallprompt` event: not in the DOM typings yet. */
export interface BeforeInstallPromptEvent extends Event {
    prompt(): Promise<void>;
    userChoice: Promise<{
        outcome: "accepted" | "dismissed";
        platform: string;
    }>;
}

/** Event bus of the app passed to controllers. */
export interface IBus {
    $emit(event: string, ...args: unknown[]): void;
}
