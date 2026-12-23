export interface SumsubReviewResult {
    reviewAnswer: string;
    moderationComment?: string;
    clientComment?: string;
    rejectLabels?: string[];
    reviewRejectType?: string;
}
export interface SumsubDocsStepStatus {
    reviewResult?: {
        reviewAnswer: string;
        moderationComment?: string;
        reviewRejectType?: string;
    };
    country?: string | null;
    idDocType?: string | null;
    imageIds?: number[];
}
export interface SumsubVerificationStatus {
    applicantId: string | null;
    reviewStatus: string;
    reviewResult: SumsubReviewResult | null;
    docsStatus: Record<string, SumsubDocsStepStatus> | null;
}
export declare const useUserVerificationSumsub: import("pinia").StoreDefinition<"UserVerificationSumsub", Pick<{
    accessToken: import("vue").Ref<string, string>;
    setAccessToken: (token: string) => void;
    verificationStatus: import("vue").Ref<{
        applicantId: string | null;
        reviewStatus: string;
        reviewResult: {
            reviewAnswer: string;
            moderationComment?: string | undefined;
            clientComment?: string | undefined;
            rejectLabels?: string[] | undefined;
            reviewRejectType?: string | undefined;
        } | null;
        docsStatus: Record<string, SumsubDocsStepStatus> | null;
    } | null, SumsubVerificationStatus | {
        applicantId: string | null;
        reviewStatus: string;
        reviewResult: {
            reviewAnswer: string;
            moderationComment?: string | undefined;
            clientComment?: string | undefined;
            rejectLabels?: string[] | undefined;
            reviewRejectType?: string | undefined;
        } | null;
        docsStatus: Record<string, SumsubDocsStepStatus> | null;
    } | null>;
    isStatusLoading: import("vue").Ref<boolean, boolean>;
    statusError: import("vue").Ref<string | null, string | null>;
    setVerificationStatus: (status: SumsubVerificationStatus) => void;
    setStatusLoading: (loading: boolean) => void;
    setStatusError: (error: string) => void;
    clearVerificationStatus: () => void;
    getReviewStatus: import("vue").ComputedRef<string | null>;
    getReviewResult: import("vue").ComputedRef<{
        reviewAnswer: string;
        moderationComment?: string | undefined;
        clientComment?: string | undefined;
        rejectLabels?: string[] | undefined;
        reviewRejectType?: string | undefined;
    } | null>;
    getDocsStatus: import("vue").ComputedRef<Record<string, SumsubDocsStepStatus> | null>;
    isPending: import("vue").ComputedRef<boolean>;
    isRejected: import("vue").ComputedRef<boolean>;
    isApproved: import("vue").ComputedRef<boolean>;
    canRetry: import("vue").ComputedRef<boolean>;
    isFinalReject: import("vue").ComputedRef<boolean>;
    getModerationComment: import("vue").ComputedRef<string | null>;
}, "accessToken" | "verificationStatus" | "isStatusLoading" | "statusError">, Pick<{
    accessToken: import("vue").Ref<string, string>;
    setAccessToken: (token: string) => void;
    verificationStatus: import("vue").Ref<{
        applicantId: string | null;
        reviewStatus: string;
        reviewResult: {
            reviewAnswer: string;
            moderationComment?: string | undefined;
            clientComment?: string | undefined;
            rejectLabels?: string[] | undefined;
            reviewRejectType?: string | undefined;
        } | null;
        docsStatus: Record<string, SumsubDocsStepStatus> | null;
    } | null, SumsubVerificationStatus | {
        applicantId: string | null;
        reviewStatus: string;
        reviewResult: {
            reviewAnswer: string;
            moderationComment?: string | undefined;
            clientComment?: string | undefined;
            rejectLabels?: string[] | undefined;
            reviewRejectType?: string | undefined;
        } | null;
        docsStatus: Record<string, SumsubDocsStepStatus> | null;
    } | null>;
    isStatusLoading: import("vue").Ref<boolean, boolean>;
    statusError: import("vue").Ref<string | null, string | null>;
    setVerificationStatus: (status: SumsubVerificationStatus) => void;
    setStatusLoading: (loading: boolean) => void;
    setStatusError: (error: string) => void;
    clearVerificationStatus: () => void;
    getReviewStatus: import("vue").ComputedRef<string | null>;
    getReviewResult: import("vue").ComputedRef<{
        reviewAnswer: string;
        moderationComment?: string | undefined;
        clientComment?: string | undefined;
        rejectLabels?: string[] | undefined;
        reviewRejectType?: string | undefined;
    } | null>;
    getDocsStatus: import("vue").ComputedRef<Record<string, SumsubDocsStepStatus> | null>;
    isPending: import("vue").ComputedRef<boolean>;
    isRejected: import("vue").ComputedRef<boolean>;
    isApproved: import("vue").ComputedRef<boolean>;
    canRetry: import("vue").ComputedRef<boolean>;
    isFinalReject: import("vue").ComputedRef<boolean>;
    getModerationComment: import("vue").ComputedRef<string | null>;
}, "getReviewStatus" | "getReviewResult" | "getDocsStatus" | "isPending" | "isRejected" | "isApproved" | "canRetry" | "isFinalReject" | "getModerationComment">, Pick<{
    accessToken: import("vue").Ref<string, string>;
    setAccessToken: (token: string) => void;
    verificationStatus: import("vue").Ref<{
        applicantId: string | null;
        reviewStatus: string;
        reviewResult: {
            reviewAnswer: string;
            moderationComment?: string | undefined;
            clientComment?: string | undefined;
            rejectLabels?: string[] | undefined;
            reviewRejectType?: string | undefined;
        } | null;
        docsStatus: Record<string, SumsubDocsStepStatus> | null;
    } | null, SumsubVerificationStatus | {
        applicantId: string | null;
        reviewStatus: string;
        reviewResult: {
            reviewAnswer: string;
            moderationComment?: string | undefined;
            clientComment?: string | undefined;
            rejectLabels?: string[] | undefined;
            reviewRejectType?: string | undefined;
        } | null;
        docsStatus: Record<string, SumsubDocsStepStatus> | null;
    } | null>;
    isStatusLoading: import("vue").Ref<boolean, boolean>;
    statusError: import("vue").Ref<string | null, string | null>;
    setVerificationStatus: (status: SumsubVerificationStatus) => void;
    setStatusLoading: (loading: boolean) => void;
    setStatusError: (error: string) => void;
    clearVerificationStatus: () => void;
    getReviewStatus: import("vue").ComputedRef<string | null>;
    getReviewResult: import("vue").ComputedRef<{
        reviewAnswer: string;
        moderationComment?: string | undefined;
        clientComment?: string | undefined;
        rejectLabels?: string[] | undefined;
        reviewRejectType?: string | undefined;
    } | null>;
    getDocsStatus: import("vue").ComputedRef<Record<string, SumsubDocsStepStatus> | null>;
    isPending: import("vue").ComputedRef<boolean>;
    isRejected: import("vue").ComputedRef<boolean>;
    isApproved: import("vue").ComputedRef<boolean>;
    canRetry: import("vue").ComputedRef<boolean>;
    isFinalReject: import("vue").ComputedRef<boolean>;
    getModerationComment: import("vue").ComputedRef<string | null>;
}, "setAccessToken" | "setVerificationStatus" | "setStatusLoading" | "setStatusError" | "clearVerificationStatus">>;
