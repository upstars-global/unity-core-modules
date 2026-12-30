import { type IUserLimit } from "../DTO/userLimits";
export declare function loadUserLimitsReq(): Promise<IUserLimit[]>;
export declare function createNewUserLimitReq(dataLimit: IUserLimit): Promise<void>;
export declare function updateUserLimitReq(dataLimit: IUserLimit): Promise<void>;
export declare function deleteUserLimitReq(limitId: number): Promise<void>;
export declare function confirmUserLimitChangeReq(token: string): Promise<void>;
