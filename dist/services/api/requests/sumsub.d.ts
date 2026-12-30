import type { SumsubVerificationStatus } from "../../../store/user/userVerificationSumsub";
export declare function getSumsubTokenReq(levelName?: string): Promise<{
    access_token: string;
} | undefined>;
export declare function getSumsubAccessTokenDirectReq(userId: string | number, levelName?: string): Promise<{
    access_token: string;
    userId: string;
} | undefined>;
export declare function getSumsubVerificationStatusReq(userId: string | number): Promise<SumsubVerificationStatus | undefined>;
