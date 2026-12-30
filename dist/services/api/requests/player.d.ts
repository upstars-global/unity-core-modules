import { type IAuthProvider, type IUserAuthProvider } from "../../../models/authProviders";
import { type IPlayerFieldsInfo } from "../../../models/common";
import { type IActiveSeason, type IDataForUpdatePass, type IDepositInsuranceClaimResponse, type IDepositInsuranceStatus, type ISeasonStartPoints, type ITwoFactorAuthData, type IUserData, type IUserGameHistoryItem, type IUserInfo, type IUserSession } from "../../../models/user";
import { type IBettingBonus } from "../DTO/bets";
import { type IPlayerPayment } from "../DTO/cashbox";
import { type UserCouponStatuses } from "../DTO/couponePromoCodes";
import { type BettingPlayerSettingsDTO, type IPlayerStats, type ISubscriptions, type IUserAccount, type IUserSettings } from "../DTO/playerDTO";
export type IPlayerGroup = string | number | null;
export interface LoadPlayerPaymentsParams {
    type?: string;
    currency?: string;
    page?: number;
    pageSize?: number;
}
export declare function changePlayerGroup(groupForAdding?: IPlayerGroup, groupForRemoving?: IPlayerGroup): Promise<void>;
export interface PlayerPaymentsResponse {
    items: IPlayerPayment[];
    pagination: {
        page: number;
        per_page: number;
        total_count: number;
    };
}
export declare function loadPlayerPayments({ type, currency, page, pageSize }?: LoadPlayerPaymentsParams): Promise<PlayerPaymentsResponse>;
export declare function cancelWithdrawRequestByID(id: number): Promise<unknown>;
export declare function loadUserBalanceReq(compatibility?: boolean): Promise<IUserAccount[]>;
export declare function selectUserWalletReq(currency: any): Promise<void>;
export declare function putUserSubscriptionReq(data: any): Promise<void>;
export declare function loadUserProfileReq(): Promise<import("../http").HttpResponse<IUserInfo> | undefined>;
export declare function loadUserSettingsReq(): Promise<IUserSettings | undefined>;
export declare function sendUserDataReq(data: any): Promise<import("../http").HttpResponse<unknown>>;
export declare function restorePasswordRequestReq(payload: any): Promise<unknown>;
export declare function restorePasswordRestoreReq(payload: any): Promise<unknown>;
export declare function confirmPlayerReq(token: string): Promise<import("../http").HttpResponse<IUserData>>;
export declare function confirmEmailResendReg(dataForConfirm: any): Promise<import("../http").HttpResponse<unknown>>;
export declare function getAuthProvidersReq(): Promise<IAuthProvider[] | undefined>;
export declare function getUserAuthProvidersReq(): Promise<IUserAuthProvider[] | undefined>;
export declare function disconnectAuthProviderReq(id: number): Promise<import("../http").HttpResponse<unknown> | undefined>;
export declare function updateAuthDetailsProvidersReq(data: Record<string, unknown>): Promise<import("../http").HttpResponse<IUserInfo> | undefined>;
export declare function loadFreshChatRestoreIdReq(id: string, project: string): Promise<{
    data: {
        restoreId: string;
    };
} | undefined>;
export declare function sendFreshChatRestoreIdReq(userId: string, restoreId: string, project: string): Promise<void>;
export declare function loadUserSubscriptionsReq(): Promise<ISubscriptions | undefined>;
export declare function loadUserStatsReq(): Promise<IPlayerStats | undefined>;
export declare function loadUserBettingBonuses(): Promise<IBettingBonus[] | undefined>;
export interface AvailableBonusesResponse {
    available_bonuses: boolean;
}
export declare function loadAvailableBonusesReq(): Promise<AvailableBonusesResponse | undefined>;
export declare function loadPlayerFieldsInfoRequest(): Promise<IPlayerFieldsInfo>;
export declare function loadBettingPlayerSettingsRequest(): Promise<BettingPlayerSettingsDTO | undefined>;
export declare function loadUserGameHistoryReq(): Promise<IUserGameHistoryItem[]>;
export declare function setDepositBonusCodeReq(code: string): Promise<void>;
export declare function deleteDepositBonusCodeReq(): Promise<void>;
export declare function updateBonusSettingsReq(data: {
    can_issue: boolean;
}): Promise<void>;
export declare function activateUserCouponReq(code: string): Promise<{
    status: UserCouponStatuses;
}>;
export declare function loadUserActiveSessionsReq(): Promise<IUserSession[]>;
export declare function closeUserSessionByIdReq(sessionId: number): Promise<void>;
export declare function updateUserPasswordReq(data: IDataForUpdatePass): Promise<import("../http").HttpResponse<unknown>>;
export declare function loadTwoFactorReq(): Promise<{
    data: ITwoFactorAuthData;
    status: number;
}>;
export declare function activateTwoFactorReq(twoFactor: ITwoFactorAuthData, code: string): Promise<ITwoFactorAuthData>;
export declare function deleteTwoFactorReq(code: string): Promise<unknown>;
export declare function leadPlayerStartSeasonInfoReq(): Promise<ISeasonStartPoints | undefined>;
export declare function seasonsActiveReq(): Promise<IActiveSeason | undefined>;
export declare function depositInsuranceStatusReq(currency: string): Promise<IDepositInsuranceStatus | undefined>;
export declare function depositInsuranceClaimReq(currency: string): Promise<IDepositInsuranceClaimResponse | undefined>;
