export declare function useUserTermsAcceptingPopup(): {
    isUserTermsNotAccepted: import("vue").ComputedRef<boolean>;
    isUserTermsAccepted: import("vue").ComputedRef<boolean>;
    runShowingTermsPopup: (autoAccept?: boolean) => void;
    showAcceptTermsPopup: () => void;
    acceptTerms: () => Promise<import("..").HttpResponse<import("..").IUserInfo> | undefined>;
};
