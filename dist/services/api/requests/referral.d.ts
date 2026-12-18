import type { IReferralCodeDTO, IReferralCodesResponseDTO, ReferralCodeClaimErrorCode, ReferralCodeCreateErrorCode, ReferralCodesLoadErrorCode } from "../DTO/referralDTO";
export declare class CreateReferralCodeError extends Error {
    readonly code: ReferralCodeCreateErrorCode;
    constructor(code: ReferralCodeCreateErrorCode);
}
export declare class LoadReferralCodesError extends Error {
    readonly code: ReferralCodesLoadErrorCode;
    constructor(code: ReferralCodesLoadErrorCode);
}
export declare class ClaimReferralCodeError extends Error {
    readonly code: ReferralCodeClaimErrorCode;
    constructor(code: ReferralCodeClaimErrorCode);
}
export declare function loadReferralCodesReq(currency?: string): Promise<IReferralCodesResponseDTO>;
export declare function createReferralCodeReq(code: string): Promise<IReferralCodeDTO>;
export declare function claimReferralCodeReq(code: string): Promise<void>;
