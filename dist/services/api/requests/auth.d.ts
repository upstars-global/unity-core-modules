import { IRespIbizaService } from "../../../models/common";
import { IUserFormData } from "../../../models/user";
import { RequestConfig } from "../http";
export declare function checkEmail(email: string): Promise<IRespIbizaService>;
type SignInRequestConfig = Omit<RequestConfig, "method" | "url" | "body">;
export declare function signIn(user: IUserFormData, config?: SignInRequestConfig): Promise<unknown>;
export declare function signOut(): Promise<void>;
export declare function registerUser(registrationData: {
    user: IUserFormData;
}): Promise<unknown>;
export declare function userAccessCheckReq(user: IUserFormData): Promise<import("../http").HttpResponse<unknown>>;
export {};
