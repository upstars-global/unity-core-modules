import { defineStore } from "pinia";
import {computed, ref, shallowRef} from "vue";

import {type IBettingConfig, IGameSearchMetaTagsConfig, IReferralProgramConfig} from "../models/configs";
import { IDisabledGamesProvider } from "../models/game";
import type { IVipProgramConfig, Level, Rewards, VipLevelSave } from "../models/levels";
import { type IActiveSeason } from "../models/user";
import { IWelcomeOfferConfigDTO } from "../services/api/DTO/configsDTO";
import { type IVipProgramConfigDTO } from "../services/api/DTO/levels";
import { useUserInfo } from "./user/userInfo";
import { useUserStatuses } from "./user/userStatuses";

export const useConfigStore = defineStore("configStore", () => {
    const gamesPageLimit = ref<number>(40);
    const referralProgramConfig = ref<IReferralProgramConfig | null>(null);
    const bettingConfig = ref<IBettingConfig | null>(null);
    const vipProgramConfig = shallowRef<IVipProgramConfig | null>(null);
    const disabledGamesProviders = ref<IDisabledGamesProvider>({});
    const welcomeOfferConfig = ref<IWelcomeOfferConfigDTO | null>(null);
    const activeSeason = ref<IActiveSeason | null>();
    const isLoadingActiveSeason = ref<boolean>(false);
    const searchMetaTagsConfig = ref<IGameSearchMetaTagsConfig>();
    const isSearchMetaTagsConfigEnabled = computed(() => searchMetaTagsConfig.value?.enableConfig ?? false);

    const getCurrentMetaTags = computed<string[]>(() => {
        const config = searchMetaTagsConfig.value;

        if (!config) {
            return [];
        }

        if (!useUserInfo().getIsLogged) {
            return config.noReg;
        }

        const group = useUserStatuses().getUserGroups.find((id) =>
            Object.prototype.hasOwnProperty.call(config, String(id)),
        );

        const groupMetaTags = group === undefined ? undefined : config[String(group)];

        return Array.isArray(groupMetaTags) && groupMetaTags.length ? groupMetaTags : config.reg;
    });

    function setGamesPageLimit(limit: number) {
        gamesPageLimit.value = limit;
    }

    function setReferralProgramConfig(config: IReferralProgramConfig) {
        referralProgramConfig.value = config;
    }

    function setBettingConfig(config: IBettingConfig | null) {
        bettingConfig.value = config;
    }

    function setVipProgramConfig(data: IVipProgramConfigDTO) {
        const {
            levelRewards,
            levelBonusesCount,
            levelCards,
            levelsConfig,
            rewardCards,
            seasonInfo,
        } = data;

        vipProgramConfig.value = {
            rewards: Object
                .entries(levelRewards)
                .reduce((acc, [ level, rewardIds ]) => {
                    acc[level as Level | VipLevelSave] = rewardIds
                        .map((id) => {
                            return rewardCards[id] && { ...rewardCards[id], id };
                        })
                        .filter(Boolean);

                    return acc;
                }, {} as Rewards),
            levelBonusesCount,
            levelCards,
            levelsConfig,
            seasonInfo,
        };
    }

    function setDisabledGamesProviders(data: IDisabledGamesProvider) {
        disabledGamesProviders.value = data;
    }

    function setWelcomeOfferConfig(data: IWelcomeOfferConfigDTO) {
        welcomeOfferConfig.value = data;
    }

    function setActiveSeason(data: IActiveSeason | null) {
        activeSeason.value = data;
    }
    function setLoadingActiveSeason(data: boolean) {
        isLoadingActiveSeason.value = data;
    }
    function setSearchMetaTagsConfig(data: IGameSearchMetaTagsConfig) {
        searchMetaTagsConfig.value = data;
    }



    return {
        gamesPageLimit,
        setGamesPageLimit,
        referralProgramConfig,
        setReferralProgramConfig,
        bettingConfig,
        setBettingConfig,
        vipProgramConfig,
        setVipProgramConfig,
        disabledGamesProviders,
        setDisabledGamesProviders,
        welcomeOfferConfig,
        setWelcomeOfferConfig,
        activeSeason,
        isLoadingActiveSeason,
        setActiveSeason,
        setLoadingActiveSeason,
        searchMetaTagsConfig,
        setSearchMetaTagsConfig,
        isSearchMetaTagsConfigEnabled,
        getCurrentMetaTags,
    };
},
{
    projectConfiguration: true, // кастомная опция только для нужных сторах
},
);
