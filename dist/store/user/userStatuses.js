import { defineStore, storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { getUnityConfig } from "../../core/registry.js";
import { useLevelsStore } from "../levels/levelsStore.js";
import { useUserInfo } from "./userInfo.js";
const useUserStatuses = defineStore("userStatuses", () => {
  const userStore = useUserInfo();
  const { getUserInfo } = storeToRefs(userStore);
  const userManager = ref(null);
  const socialNetworkAuthGroups = ref([]);
  const availableBonuses = ref(null);
  const getUserLevelInfo = computed(() => {
    const levelsStore = useLevelsStore();
    const { id } = getUserInfo.value?.statuses?.find((group) => {
      return !Number(group.id);
    }) || {};
    if (!id) {
      return {};
    }
    return levelsStore.getLevelsById(id);
  });
  const getUserStatuses = computed(() => {
    return getUserInfo.value.statuses;
  });
  const getUserGroups = computed(() => {
    return getUserStatuses.value.map((group) => {
      return Number(group.id) || group.id;
    });
  });
  const isUserTester = computed(() => {
    return getUserGroups.value.includes(getUnityConfig("userStatuses").testGroupId);
  });
  const isMultiAccount = computed(() => {
    if (availableBonuses.value === null) {
      return false;
    }
    return !availableBonuses.value;
  });
  const userVipGroup = computed(() => {
    return getUnityConfig("userStatuses").vipGroups.find((group) => getUserGroups.value.includes(group));
  });
  const isVip = computed(() => Boolean(userVipGroup.value));
  const userVipStatus = computed(() => {
    return userVipGroup.value ? getUnityConfig("userStatuses").vipClubStatuses[userVipGroup.value] : null;
  });
  const getUserLevelId = computed(() => {
    return getUnityConfig("userStatuses").allLevels.find((level) => getUserGroups.value.includes(level));
  });
  const isDiamond = computed(() => {
    return userVipGroup.value !== void 0 && userVipGroup.value === getUnityConfig("userStatuses").diamondGroup;
  });
  const isRegisteredViaSocialNetwork = computed(() => {
    return socialNetworkAuthGroups.value.some((status) => getUserGroups.value.includes(status));
  });
  const getUserManager = computed(() => {
    return userManager.value;
  });
  function setUserManager(manager) {
    userManager.value = manager;
  }
  function clearUserManager() {
    userManager.value = null;
  }
  function setSocialNetworkAuthGroups(groups) {
    socialNetworkAuthGroups.value = groups;
  }
  function setAvailableBonuses(value) {
    availableBonuses.value = value;
  }
  return {
    getUserLevelInfo,
    getUserStatuses,
    getUserGroups,
    isUserTester,
    isMultiAccount,
    isVip,
    isDiamond,
    userManager,
    getUserManager,
    setUserManager,
    userVipStatus,
    userVipGroup,
    isRegisteredViaSocialNetwork,
    getUserLevelId,
    setSocialNetworkAuthGroups,
    clearUserManager,
    setAvailableBonuses
  };
});
export {
  useUserStatuses
};
//# sourceMappingURL=userStatuses.js.map
