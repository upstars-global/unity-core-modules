interface IUserTermsAcceptingPopupOptions {
    getAcceptTermsExtraFields?: () => Record<string, unknown>;
    onTermsAccepted?: () => Promise<unknown> | unknown;
}
export declare function useUserTermsAcceptingPopup(options?: IUserTermsAcceptingPopupOptions): {
    isUserTermsNotAccepted: import("vue").ComputedRef<boolean>;
    isUserTermsAccepted: import("vue").ComputedRef<boolean>;
    runShowingTermsPopup: (autoAccept?: boolean) => Promise<import("..").HttpResponse<import("..").IUserInfo> | undefined> | undefined;
    showAcceptTermsPopup: () => void;
    acceptTerms: () => Promise<import("..").HttpResponse<import("..").IUserInfo> | undefined>;
};
export {};
