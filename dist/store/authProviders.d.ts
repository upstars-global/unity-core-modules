import { AuthProviders, type IAuthProvider, type IUserAuthProvider } from "../models/authProviders";
export declare const useAuthProvidersStore: import("pinia").StoreDefinition<"authProviders", Pick<{
    authProviders: import("vue").Ref<{
        name: AuthProviders;
        url: string;
    }[], IAuthProvider[] | {
        name: AuthProviders;
        url: string;
    }[]>;
    userAuthProvidersLoaded: import("vue").Ref<boolean, boolean>;
    setUserAuthProvidersLoadedStatus: (status: boolean) => void;
    userAuthProviders: import("vue").Ref<{
        id: number;
        type: string;
        active: boolean;
        uid: string;
        social_network_account: string;
        confirmed_at: string;
        removable: boolean;
    }[], IUserAuthProvider[] | {
        id: number;
        type: string;
        active: boolean;
        uid: string;
        social_network_account: string;
        confirmed_at: string;
        removable: boolean;
    }[]>;
    setAuthProviders: (providers: IAuthProvider[]) => void;
    setUserAuthProviders: (providers: IUserAuthProvider[]) => void;
    getProviderList: import("vue").ComputedRef<{
        connected: boolean;
        id?: number | undefined;
        type?: string | undefined;
        active?: boolean | undefined;
        uid?: string | undefined;
        social_network_account?: string | undefined;
        confirmed_at?: string | undefined;
        removable?: boolean | undefined;
        name: AuthProviders;
        url: string;
    }[]>;
    clearState: () => void;
}, "authProviders" | "userAuthProvidersLoaded" | "userAuthProviders">, Pick<{
    authProviders: import("vue").Ref<{
        name: AuthProviders;
        url: string;
    }[], IAuthProvider[] | {
        name: AuthProviders;
        url: string;
    }[]>;
    userAuthProvidersLoaded: import("vue").Ref<boolean, boolean>;
    setUserAuthProvidersLoadedStatus: (status: boolean) => void;
    userAuthProviders: import("vue").Ref<{
        id: number;
        type: string;
        active: boolean;
        uid: string;
        social_network_account: string;
        confirmed_at: string;
        removable: boolean;
    }[], IUserAuthProvider[] | {
        id: number;
        type: string;
        active: boolean;
        uid: string;
        social_network_account: string;
        confirmed_at: string;
        removable: boolean;
    }[]>;
    setAuthProviders: (providers: IAuthProvider[]) => void;
    setUserAuthProviders: (providers: IUserAuthProvider[]) => void;
    getProviderList: import("vue").ComputedRef<{
        connected: boolean;
        id?: number | undefined;
        type?: string | undefined;
        active?: boolean | undefined;
        uid?: string | undefined;
        social_network_account?: string | undefined;
        confirmed_at?: string | undefined;
        removable?: boolean | undefined;
        name: AuthProviders;
        url: string;
    }[]>;
    clearState: () => void;
}, "getProviderList">, Pick<{
    authProviders: import("vue").Ref<{
        name: AuthProviders;
        url: string;
    }[], IAuthProvider[] | {
        name: AuthProviders;
        url: string;
    }[]>;
    userAuthProvidersLoaded: import("vue").Ref<boolean, boolean>;
    setUserAuthProvidersLoadedStatus: (status: boolean) => void;
    userAuthProviders: import("vue").Ref<{
        id: number;
        type: string;
        active: boolean;
        uid: string;
        social_network_account: string;
        confirmed_at: string;
        removable: boolean;
    }[], IUserAuthProvider[] | {
        id: number;
        type: string;
        active: boolean;
        uid: string;
        social_network_account: string;
        confirmed_at: string;
        removable: boolean;
    }[]>;
    setAuthProviders: (providers: IAuthProvider[]) => void;
    setUserAuthProviders: (providers: IUserAuthProvider[]) => void;
    getProviderList: import("vue").ComputedRef<{
        connected: boolean;
        id?: number | undefined;
        type?: string | undefined;
        active?: boolean | undefined;
        uid?: string | undefined;
        social_network_account?: string | undefined;
        confirmed_at?: string | undefined;
        removable?: boolean | undefined;
        name: AuthProviders;
        url: string;
    }[]>;
    clearState: () => void;
}, "clearState" | "setUserAuthProvidersLoadedStatus" | "setAuthProviders" | "setUserAuthProviders">>;
