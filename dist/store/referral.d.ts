import { IReferralCodeDTO, IReferralCodesResponseDTO } from "../services/api/DTO/referralDTO";
export declare const useReferral: import("pinia").StoreDefinition<"referral", Pick<{
    referralCodes: import("vue").Ref<{
        refcode: string;
        claimed_amount: number;
        users_count: number;
        completed_users_count: number;
        to_claim_amount: number;
    }[], IReferralCodeDTO[] | {
        refcode: string;
        claimed_amount: number;
        users_count: number;
        completed_users_count: number;
        to_claim_amount: number;
    }[]>;
    referralStatistic: import("vue").Ref<{
        total_invited: number;
        total_claimed: number;
    }, {
        total_invited: number;
        total_claimed: number;
    } | {
        total_invited: number;
        total_claimed: number;
    }>;
    setReferralCodes: (codes: IReferralCodeDTO[]) => void;
    setStatistics: (stats: IReferralCodesResponseDTO["aggregated_data"]) => void;
    addReferralCode: (code: IReferralCodeDTO) => void;
}, "referralCodes" | "referralStatistic">, Pick<{
    referralCodes: import("vue").Ref<{
        refcode: string;
        claimed_amount: number;
        users_count: number;
        completed_users_count: number;
        to_claim_amount: number;
    }[], IReferralCodeDTO[] | {
        refcode: string;
        claimed_amount: number;
        users_count: number;
        completed_users_count: number;
        to_claim_amount: number;
    }[]>;
    referralStatistic: import("vue").Ref<{
        total_invited: number;
        total_claimed: number;
    }, {
        total_invited: number;
        total_claimed: number;
    } | {
        total_invited: number;
        total_claimed: number;
    }>;
    setReferralCodes: (codes: IReferralCodeDTO[]) => void;
    setStatistics: (stats: IReferralCodesResponseDTO["aggregated_data"]) => void;
    addReferralCode: (code: IReferralCodeDTO) => void;
}, never>, Pick<{
    referralCodes: import("vue").Ref<{
        refcode: string;
        claimed_amount: number;
        users_count: number;
        completed_users_count: number;
        to_claim_amount: number;
    }[], IReferralCodeDTO[] | {
        refcode: string;
        claimed_amount: number;
        users_count: number;
        completed_users_count: number;
        to_claim_amount: number;
    }[]>;
    referralStatistic: import("vue").Ref<{
        total_invited: number;
        total_claimed: number;
    }, {
        total_invited: number;
        total_claimed: number;
    } | {
        total_invited: number;
        total_claimed: number;
    }>;
    setReferralCodes: (codes: IReferralCodeDTO[]) => void;
    setStatistics: (stats: IReferralCodesResponseDTO["aggregated_data"]) => void;
    addReferralCode: (code: IReferralCodeDTO) => void;
}, "setReferralCodes" | "setStatistics" | "addReferralCode">>;
