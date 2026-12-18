type StagIdWelcomePack = string | number;
export type IWaitingShowWelcomePack = Promise<StagIdWelcomePack | null>;
export declare const useWelcomePack: () => {
    showWelcomePack: import("vue").ComputedRef<StagIdWelcomePack | null>;
    waitingShowWelcomePack: () => IWaitingShowWelcomePack;
};
export {};
