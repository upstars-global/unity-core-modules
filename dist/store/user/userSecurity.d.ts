import { type ITwoFactorAuthData, type IUserSession } from "../../models/user";
export declare const useUserSecurity: import("pinia").StoreDefinition<"userSecurity", Pick<{
    userActiveSessions: import("vue").Ref<{
        id: number;
        ip: string;
        country: string;
        user_agent: string;
        created_at: string;
        current: boolean;
    }[], IUserSession[] | {
        id: number;
        ip: string;
        country: string;
        user_agent: string;
        created_at: string;
        current: boolean;
    }[]>;
    setUserActiveSessions: (sessions: IUserSession[]) => void;
    twoFactorData: import("vue").Ref<{
        otp_secret: string;
        data: string;
    }, ITwoFactorAuthData | {
        otp_secret: string;
        data: string;
    }>;
    setTwoFactorData: (data: ITwoFactorAuthData) => void;
}, "userActiveSessions" | "twoFactorData">, Pick<{
    userActiveSessions: import("vue").Ref<{
        id: number;
        ip: string;
        country: string;
        user_agent: string;
        created_at: string;
        current: boolean;
    }[], IUserSession[] | {
        id: number;
        ip: string;
        country: string;
        user_agent: string;
        created_at: string;
        current: boolean;
    }[]>;
    setUserActiveSessions: (sessions: IUserSession[]) => void;
    twoFactorData: import("vue").Ref<{
        otp_secret: string;
        data: string;
    }, ITwoFactorAuthData | {
        otp_secret: string;
        data: string;
    }>;
    setTwoFactorData: (data: ITwoFactorAuthData) => void;
}, never>, Pick<{
    userActiveSessions: import("vue").Ref<{
        id: number;
        ip: string;
        country: string;
        user_agent: string;
        created_at: string;
        current: boolean;
    }[], IUserSession[] | {
        id: number;
        ip: string;
        country: string;
        user_agent: string;
        created_at: string;
        current: boolean;
    }[]>;
    setUserActiveSessions: (sessions: IUserSession[]) => void;
    twoFactorData: import("vue").Ref<{
        otp_secret: string;
        data: string;
    }, ITwoFactorAuthData | {
        otp_secret: string;
        data: string;
    }>;
    setTwoFactorData: (data: ITwoFactorAuthData) => void;
}, "setUserActiveSessions" | "setTwoFactorData">>;
