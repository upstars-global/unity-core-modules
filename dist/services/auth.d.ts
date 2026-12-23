import { type NavigationFailure } from "vue-router";
import { CloudflareChallengeReason } from "../models/cloudflareChallenge";
import { IRespIbizaService } from "../models/common";
import { IUserFormData, IUserInfo } from "../models/user";
interface LoginFormData extends IUserFormData {
    route?: string;
    challengeReason?: CloudflareChallengeReason;
    challengeReturnTo?: string;
}
export declare function checkEmailVerify(email: string): Promise<IRespIbizaService>;
type LoadAuthData = ({ route }?: {
    route?: string;
}) => Promise<void | IUserInfo>;
type ClearFreshChatUser = () => Promise<void>;
interface LoginTwoFactorDeps {
    loadAuthData: LoadAuthData;
}
interface LoginDeps extends LoginTwoFactorDeps {
    clearFreshChatUser: ClearFreshChatUser;
}
interface LogoutDeps {
    clearFreshChatUser: ClearFreshChatUser;
    resetAuthData(redirect?: string | undefined): Promise<void | NavigationFailure>;
}
interface RegistrationDeps {
    loadAuthData: LoadAuthData;
}
export declare function createLoginTwoFactor({ loadAuthData }: LoginTwoFactorDeps): (otp: string) => Promise<unknown>;
export declare function createLogin({ loadAuthData, clearFreshChatUser }: LoginDeps): (formData: LoginFormData) => Promise<unknown>;
export declare function createLogout({ clearFreshChatUser, resetAuthData }: LogoutDeps): (redirect: string) => Promise<void>;
export declare function createRegistration({ loadAuthData }: RegistrationDeps): (registrationData: any) => Promise<unknown>;
export {};
