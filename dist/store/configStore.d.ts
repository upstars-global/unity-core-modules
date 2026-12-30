import { type IBettingConfig, IGameSearchMetaTagsConfig, IReferralProgramConfig } from "../models/configs";
import { IDisabledGamesProvider } from "../models/game";
import type { IVipProgramConfig } from "../models/levels";
import { type IActiveSeason } from "../models/user";
import { IWelcomeOfferConfigDTO } from "../services/api/DTO/configsDTO";
import { type IVipProgramConfigDTO } from "../services/api/DTO/levels";
export declare const useConfigStore: import("pinia").StoreDefinition<"configStore", Pick<{
    gamesPageLimit: import("vue").Ref<number, number>;
    setGamesPageLimit: (limit: number) => void;
    referralProgramConfig: import("vue").Ref<{
        bonusAmount?: Record<string, number> | undefined;
        minDeposit?: Record<string, number> | undefined;
    } | null, IReferralProgramConfig | {
        bonusAmount?: Record<string, number> | undefined;
        minDeposit?: Record<string, number> | undefined;
    } | null>;
    setReferralProgramConfig: (config: IReferralProgramConfig) => void;
    bettingConfig: import("vue").Ref<IBettingConfig | null, IBettingConfig | null>;
    setBettingConfig: (config: IBettingConfig | null) => void;
    vipProgramConfig: import("vue").ShallowRef<IVipProgramConfig | null, IVipProgramConfig | null>;
    setVipProgramConfig: (data: IVipProgramConfigDTO) => void;
    disabledGamesProviders: import("vue").Ref<IDisabledGamesProvider, IDisabledGamesProvider>;
    setDisabledGamesProviders: (data: IDisabledGamesProvider) => void;
    welcomeOfferConfig: import("vue").Ref<{
        stag: {
            [x: string]: {
                image: {
                    src: string;
                    srcRetina: string;
                };
                title?: string;
                description?: string;
            };
        };
        geoIp: {
            [x: string]: {
                image: {
                    src: string;
                    srcRetina: string;
                };
                title?: string;
                description?: string;
            };
        };
    } | null, IWelcomeOfferConfigDTO | {
        stag: {
            [x: string]: {
                image: {
                    src: string;
                    srcRetina: string;
                };
                title?: string;
                description?: string;
            };
        };
        geoIp: {
            [x: string]: {
                image: {
                    src: string;
                    srcRetina: string;
                };
                title?: string;
                description?: string;
            };
        };
    } | null>;
    setWelcomeOfferConfig: (data: IWelcomeOfferConfigDTO) => void;
    activeSeason: import("vue").Ref<IActiveSeason | null | undefined, IActiveSeason | null | undefined>;
    isLoadingActiveSeason: import("vue").Ref<boolean, boolean>;
    setActiveSeason: (data: IActiveSeason | null) => void;
    setLoadingActiveSeason: (data: boolean) => void;
    searchMetaTagsConfig: import("vue").Ref<IGameSearchMetaTagsConfig | undefined, IGameSearchMetaTagsConfig | undefined>;
    setSearchMetaTagsConfig: (data: IGameSearchMetaTagsConfig) => void;
    isSearchMetaTagsConfigEnabled: import("vue").ComputedRef<boolean>;
    getCurrentMetaTags: import("vue").ComputedRef<string[]>;
}, "gamesPageLimit" | "referralProgramConfig" | "bettingConfig" | "vipProgramConfig" | "disabledGamesProviders" | "welcomeOfferConfig" | "activeSeason" | "isLoadingActiveSeason" | "searchMetaTagsConfig">, Pick<{
    gamesPageLimit: import("vue").Ref<number, number>;
    setGamesPageLimit: (limit: number) => void;
    referralProgramConfig: import("vue").Ref<{
        bonusAmount?: Record<string, number> | undefined;
        minDeposit?: Record<string, number> | undefined;
    } | null, IReferralProgramConfig | {
        bonusAmount?: Record<string, number> | undefined;
        minDeposit?: Record<string, number> | undefined;
    } | null>;
    setReferralProgramConfig: (config: IReferralProgramConfig) => void;
    bettingConfig: import("vue").Ref<IBettingConfig | null, IBettingConfig | null>;
    setBettingConfig: (config: IBettingConfig | null) => void;
    vipProgramConfig: import("vue").ShallowRef<IVipProgramConfig | null, IVipProgramConfig | null>;
    setVipProgramConfig: (data: IVipProgramConfigDTO) => void;
    disabledGamesProviders: import("vue").Ref<IDisabledGamesProvider, IDisabledGamesProvider>;
    setDisabledGamesProviders: (data: IDisabledGamesProvider) => void;
    welcomeOfferConfig: import("vue").Ref<{
        stag: {
            [x: string]: {
                image: {
                    src: string;
                    srcRetina: string;
                };
                title?: string;
                description?: string;
            };
        };
        geoIp: {
            [x: string]: {
                image: {
                    src: string;
                    srcRetina: string;
                };
                title?: string;
                description?: string;
            };
        };
    } | null, IWelcomeOfferConfigDTO | {
        stag: {
            [x: string]: {
                image: {
                    src: string;
                    srcRetina: string;
                };
                title?: string;
                description?: string;
            };
        };
        geoIp: {
            [x: string]: {
                image: {
                    src: string;
                    srcRetina: string;
                };
                title?: string;
                description?: string;
            };
        };
    } | null>;
    setWelcomeOfferConfig: (data: IWelcomeOfferConfigDTO) => void;
    activeSeason: import("vue").Ref<IActiveSeason | null | undefined, IActiveSeason | null | undefined>;
    isLoadingActiveSeason: import("vue").Ref<boolean, boolean>;
    setActiveSeason: (data: IActiveSeason | null) => void;
    setLoadingActiveSeason: (data: boolean) => void;
    searchMetaTagsConfig: import("vue").Ref<IGameSearchMetaTagsConfig | undefined, IGameSearchMetaTagsConfig | undefined>;
    setSearchMetaTagsConfig: (data: IGameSearchMetaTagsConfig) => void;
    isSearchMetaTagsConfigEnabled: import("vue").ComputedRef<boolean>;
    getCurrentMetaTags: import("vue").ComputedRef<string[]>;
}, "isSearchMetaTagsConfigEnabled" | "getCurrentMetaTags">, Pick<{
    gamesPageLimit: import("vue").Ref<number, number>;
    setGamesPageLimit: (limit: number) => void;
    referralProgramConfig: import("vue").Ref<{
        bonusAmount?: Record<string, number> | undefined;
        minDeposit?: Record<string, number> | undefined;
    } | null, IReferralProgramConfig | {
        bonusAmount?: Record<string, number> | undefined;
        minDeposit?: Record<string, number> | undefined;
    } | null>;
    setReferralProgramConfig: (config: IReferralProgramConfig) => void;
    bettingConfig: import("vue").Ref<IBettingConfig | null, IBettingConfig | null>;
    setBettingConfig: (config: IBettingConfig | null) => void;
    vipProgramConfig: import("vue").ShallowRef<IVipProgramConfig | null, IVipProgramConfig | null>;
    setVipProgramConfig: (data: IVipProgramConfigDTO) => void;
    disabledGamesProviders: import("vue").Ref<IDisabledGamesProvider, IDisabledGamesProvider>;
    setDisabledGamesProviders: (data: IDisabledGamesProvider) => void;
    welcomeOfferConfig: import("vue").Ref<{
        stag: {
            [x: string]: {
                image: {
                    src: string;
                    srcRetina: string;
                };
                title?: string;
                description?: string;
            };
        };
        geoIp: {
            [x: string]: {
                image: {
                    src: string;
                    srcRetina: string;
                };
                title?: string;
                description?: string;
            };
        };
    } | null, IWelcomeOfferConfigDTO | {
        stag: {
            [x: string]: {
                image: {
                    src: string;
                    srcRetina: string;
                };
                title?: string;
                description?: string;
            };
        };
        geoIp: {
            [x: string]: {
                image: {
                    src: string;
                    srcRetina: string;
                };
                title?: string;
                description?: string;
            };
        };
    } | null>;
    setWelcomeOfferConfig: (data: IWelcomeOfferConfigDTO) => void;
    activeSeason: import("vue").Ref<IActiveSeason | null | undefined, IActiveSeason | null | undefined>;
    isLoadingActiveSeason: import("vue").Ref<boolean, boolean>;
    setActiveSeason: (data: IActiveSeason | null) => void;
    setLoadingActiveSeason: (data: boolean) => void;
    searchMetaTagsConfig: import("vue").Ref<IGameSearchMetaTagsConfig | undefined, IGameSearchMetaTagsConfig | undefined>;
    setSearchMetaTagsConfig: (data: IGameSearchMetaTagsConfig) => void;
    isSearchMetaTagsConfigEnabled: import("vue").ComputedRef<boolean>;
    getCurrentMetaTags: import("vue").ComputedRef<string[]>;
}, "setGamesPageLimit" | "setReferralProgramConfig" | "setBettingConfig" | "setVipProgramConfig" | "setDisabledGamesProviders" | "setWelcomeOfferConfig" | "setActiveSeason" | "setLoadingActiveSeason" | "setSearchMetaTagsConfig">>;
