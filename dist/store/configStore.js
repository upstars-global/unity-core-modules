import { defineStore } from "pinia";
import { ref, shallowRef, computed } from "vue";
import { useUserInfo } from "./user/userInfo.js";
import { useUserStatuses } from "./user/userStatuses.js";
const useConfigStore = defineStore("configStore", () => {
  const gamesPageLimit = ref(40);
  const referralProgramConfig = ref(null);
  const bettingConfig = ref(null);
  const vipProgramConfig = shallowRef(null);
  const disabledGamesProviders = ref({});
  const welcomeOfferConfig = ref(null);
  const activeSeason = ref();
  const isLoadingActiveSeason = ref(false);
  const searchMetaTagsConfig = ref();
  const isSearchMetaTagsConfigEnabled = computed(() => searchMetaTagsConfig.value?.enableConfig ?? false);
  const getCurrentMetaTags = computed(() => {
    const config = searchMetaTagsConfig.value;
    if (!config) {
      return [];
    }
    if (!useUserInfo().getIsLogged) {
      return config.noReg;
    }
    const group = useUserStatuses().getUserGroups.find(
      (id) => Object.prototype.hasOwnProperty.call(config, String(id))
    );
    const groupMetaTags = group === void 0 ? void 0 : config[String(group)];
    return Array.isArray(groupMetaTags) && groupMetaTags.length ? groupMetaTags : config.reg;
  });
  function setGamesPageLimit(limit) {
    gamesPageLimit.value = limit;
  }
  function setReferralProgramConfig(config) {
    referralProgramConfig.value = config;
  }
  function setBettingConfig(config) {
    bettingConfig.value = config;
  }
  function setVipProgramConfig(data) {
    const {
      levelRewards,
      levelBonusesCount,
      levelCards,
      levelsConfig,
      rewardCards,
      seasonInfo
    } = data;
    vipProgramConfig.value = {
      rewards: Object.entries(levelRewards).reduce((acc, [level, rewardIds]) => {
        acc[level] = rewardIds.map((id) => {
          return rewardCards[id] && { ...rewardCards[id], id };
        }).filter(Boolean);
        return acc;
      }, {}),
      levelBonusesCount,
      levelCards,
      levelsConfig,
      seasonInfo
    };
  }
  function setDisabledGamesProviders(data) {
    disabledGamesProviders.value = data;
  }
  function setWelcomeOfferConfig(data) {
    welcomeOfferConfig.value = data;
  }
  function setActiveSeason(data) {
    activeSeason.value = data;
  }
  function setLoadingActiveSeason(data) {
    isLoadingActiveSeason.value = data;
  }
  function setSearchMetaTagsConfig(data) {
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
    getCurrentMetaTags
  };
});
export {
  useConfigStore
};
//# sourceMappingURL=configStore.js.map
