import { defineStore, storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { useCommon } from "../common.js";
const defaultUser = {
  user_id: "",
  level: 1,
  hash: "",
  userDataIsSet: false,
  dataIsLoaded: false,
  dataUserLoadedOneTime: false,
  // @ts-expect-error Type 'null' is not assignable to type 'number'
  id: null,
  email: "",
  auth_fields_missed: [],
  statuses: [],
  created_at: "",
  current_sign_in_at: "",
  confirmed_at: "",
  deposit_bonus_code: null,
  can_issue_bonuses: false,
  profession: null,
  autoregistered: false,
  autologin_link: null,
  verified: false,
  license_name: "",
  sow_questionnaire_expires_at: null,
  two_factor_enabled: false,
  address: null,
  nickname: null,
  gender: null,
  receive_promos: false,
  city: null,
  first_name: null,
  receive_sms_promos: false,
  postal_code: null,
  country: null,
  date_of_birth: null,
  last_name: null,
  currency: "",
  language: "",
  sumsub_verified: null
};
const useUserInfo = defineStore("userInfo", () => {
  const useCommonStore = useCommon();
  const { getDefaultCurrency, getCurrencyCrypto } = storeToRefs(useCommonStore);
  const info = ref(defaultUser);
  const settings = ref();
  const isLoadedUsedData = ref(false);
  const freshchatRestoreIdLoaded = ref(false);
  const freshchatRestoreId = ref("");
  const isLogged = ref(false);
  const isLoadUserProfile = ref(false);
  const subscriptions = ref();
  const notice = ref([]);
  const stats = ref();
  const bettingBonuses = ref([]);
  const bettingPlayerSettings = ref({
    oddsTypes: [],
    selectedOddsType: "european"
  });
  const userStartSeasonInfo = ref();
  const getUserInfo = computed(() => info.value);
  const getUserBettingBonuses = computed(() => bettingBonuses.value);
  const getUserSumsubVerified = computed(() => getUserInfo.value.sumsub_verified);
  const getUserVerified = computed(() => getUserInfo.value.verified);
  const getUserSubscriptions = computed(() => subscriptions.value);
  const getUserCurrency = computed(() => info.value.currency || getDefaultCurrency.value);
  const getIsLogged = computed(() => isLogged.value);
  const getNotice = computed(() => notice.value);
  const getSettings = computed(() => settings.value);
  const getFreshChatRestoreIdLoaded = computed(() => freshchatRestoreIdLoaded.value);
  const getFreshChatRestoreId = computed(() => freshchatRestoreId.value);
  const isCryptoUserCurrency = computed(() => getCurrencyCrypto.value.includes(getUserCurrency.value));
  const getIsUserLoadedOneTime = computed(() => info.value.dataUserLoadedOneTime);
  const getDataIsLoaded = computed(() => info.value.dataIsLoaded);
  const getUserNickName = computed(() => info.value.nickname || info.value.email);
  const getIsLoadedUsedData = computed(() => isLoadedUsedData.value);
  const getPlayerStats = computed(() => stats.value);
  const getUserStartSeasonInfo = computed(() => userStartSeasonInfo.value);
  function setPlayerStats(data) {
    stats.value = data;
  }
  function setUserData(data) {
    const payload = {
      ...data,
      nick_name: data.nickname || data.email,
      locale: data.language,
      user_id: data.id,
      userDataIsSet: Boolean(data.first_name),
      dataIsLoaded: true
    };
    info.value = Object.assign({}, info.value, payload);
    isLoadedUsedData.value = true;
  }
  function setUserSubscriptions(data) {
    subscriptions.value = data;
  }
  function setUserInfo(data) {
    info.value = data;
  }
  function addUserGroup(userGroup) {
    info.value.statuses.push(userGroup);
  }
  function removeUserGroup(userGroup) {
    const indexCurrentGroup = info.value.statuses.findIndex(({ id }) => String(id) === String(userGroup.id));
    if (indexCurrentGroup >= 0) {
      info.value.statuses.splice(indexCurrentGroup, 1);
    }
  }
  function setUserStatuses(userGroups) {
    info.value.statuses = userGroups;
  }
  function clearUserData() {
    info.value = defaultUser;
    isLogged.value = false;
    notice.value = [];
  }
  function toggleUserIsLogged(status) {
    isLogged.value = status;
  }
  function setFreshChatRestoreIdLoaded(status = true) {
    freshchatRestoreIdLoaded.value = status;
  }
  function setFreshChatRestoreId(restoreId) {
    freshchatRestoreId.value = restoreId;
  }
  function addUserStatuses(newStatus) {
    const statusId = String(newStatus.id);
    info.value.statuses = [
      ...info.value.statuses.filter(({ id }) => String(id) !== statusId),
      newStatus
    ];
  }
  const getSubunitsToUnitsByCode = (codeProp) => {
    const { currencies } = storeToRefs(useCommonStore);
    const currencyInfo = currencies.value.find(({ code }) => {
      return code === (codeProp || getUserInfo.value?.currency);
    });
    return currencyInfo?.subunits_to_unit;
  };
  function setUserInfoSavedFlag(flag = true) {
    info.value.saved = flag;
  }
  function updateUserInfo(data) {
    info.value = {
      ...info.value,
      ...data
    };
  }
  function setBettingBonuses(data) {
    bettingBonuses.value = data;
  }
  function setBettingPlayerSettings(data) {
    bettingPlayerSettings.value = data;
  }
  function setUserSettings(data) {
    settings.value = data;
  }
  function toggleIsLoadUserProfile(value) {
    isLoadUserProfile.value = value;
  }
  function setUserSeasonStartPoints(data) {
    userStartSeasonInfo.value = data;
  }
  return {
    getUserInfo,
    setUserInfo,
    getUserSumsubVerified,
    getUserVerified,
    info,
    updateUserInfo,
    isLogged,
    getUserCurrency,
    isCryptoUserCurrency,
    getIsLogged,
    getNotice,
    getSettings,
    getFreshChatRestoreIdLoaded,
    setFreshChatRestoreIdLoaded,
    getFreshChatRestoreId,
    setFreshChatRestoreId,
    getUserSubscriptions,
    setUserSubscriptions,
    getIsUserLoadedOneTime,
    getDataIsLoaded,
    getUserNickName,
    getIsLoadedUsedData,
    getUserBettingBonuses,
    getPlayerStats,
    getUserStartSeasonInfo,
    setPlayerStats,
    getSubunitsToUnitsByCode,
    toggleUserIsLogged,
    setUserData,
    addUserGroup,
    removeUserGroup,
    clearUserData,
    addUserStatuses,
    setUserStatuses,
    setUserInfoSavedFlag,
    setBettingBonuses,
    bettingPlayerSettings,
    setBettingPlayerSettings,
    setUserSettings,
    isLoadUserProfile,
    toggleIsLoadUserProfile,
    setUserSeasonStartPoints
  };
});
export {
  useUserInfo
};
//# sourceMappingURL=userInfo.js.map
