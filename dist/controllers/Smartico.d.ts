export declare function getSmartico(): import("@smartico/public-api").SmarticoGlobal | undefined;
export declare function useSmartico(): {
    addSmarticoIdentifyListener: (callback: (errCode: number) => void) => void;
    executeSmarticoAction: (action: string) => void;
    handleSmarticoIdentify: typeof handleSmarticoIdentify;
    trackSmarticoAction: typeof trackSmarticoAction;
    removeSmarticoIdentifyListener: (callback: (errCode: number) => void) => void;
    setSmarticoPopupsSuspendedBy: (source: string, suspend: boolean) => void;
    suspendSmarticoInbox: (suspend: boolean) => void;
    suspendSmarticoPopups: (suspend: boolean) => void;
    updateSmarticoUser: (userId?: string, userLanguage?: string) => void;
};
export interface SmarticoAction {
    name: string;
    payload?: Record<string, string | number>;
}
export declare function handleSmarticoIdentify(errorCode: number): void;
export declare function trackSmarticoAction(name: string, payload?: SmarticoAction["payload"]): void;
export declare function useSmarticoView(getAction: () => SmarticoAction | undefined, getViewKey?: () => string): void;
