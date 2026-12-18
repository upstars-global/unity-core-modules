import type { ReferralCodeClaimErrorCode, ReferralCodeCreateErrorCode, ReferralCodesLoadErrorCode } from "./api/DTO/referralDTO";
type ReferralServiceResult<TCode extends string = never> = {
    ok: true;
} | {
    ok: false;
    code: TCode | "unknown_error";
};
type LoadReferralCodesResult = ReferralServiceResult<ReferralCodesLoadErrorCode>;
type CreateReferralCodeResult = ReferralServiceResult<ReferralCodeCreateErrorCode>;
type ClaimReferralCodeResult = ReferralServiceResult<ReferralCodeClaimErrorCode>;
export declare function loadReferralCodes(): Promise<LoadReferralCodesResult>;
export declare function createReferralCode(code: string): Promise<CreateReferralCodeResult>;
export declare function claimReferralCode(code: string): Promise<ClaimReferralCodeResult>;
export {};
