import { storeToRefs, getActivePinia } from "pinia";
import CoveryController from "../controllers/CoveryController.js";
import { cioIdentifyUser } from "../controllers/CustomerIO.js";
import { log } from "../controllers/Logger.js";
import { getUnityConfig } from "../core/registry.js";
import { isApiError } from "../helpers/apiErrors.js";
import { EnumContextFields, EnumFormFields } from "../models/common.js";
import { EventBus } from "../plugins/EventBus.js";
import { useCommon } from "../store/common.js";
import { useConfigStore } from "../store/configStore.js";
import { useGiftsStore } from "../store/gifts.js";
import { useMultilangStore } from "../store/multilang.js";
import { useUserInfo } from "../store/user/userInfo.js";
import { useUserStatuses } from "../store/user/userStatuses.js";
import { isHttpError } from "./api/http.js";
import { userAccessCheckReq } from "./api/requests/auth.js";
import { loadManagersConfigReq } from "./api/requests/configs.js";
import { activeCouponReq } from "./api/requests/couponePromoCodes.js";
import { deleteDocument, loadDocuments, uploadDocuments } from "./api/requests/documents.js";
import { activateTwoFactorReq, activateUserCouponReq, changePlayerGroup, depositInsuranceClaimReq, closeUserSessionByIdReq, confirmEmailResendReg, confirmPlayerReq, deleteDepositBonusCodeReq, deleteTwoFactorReq, leadPlayerStartSeasonInfoReq, seasonsActiveReq, loadAvailableBonusesReq, loadBettingPlayerSettingsRequest, depositInsuranceStatusReq, loadFreshChatRestoreIdReq, loadPlayerFieldsInfoRequest, loadTwoFactorReq, loadUserActiveSessionsReq, loadUserBettingBonuses, loadUserGameHistoryReq, loadUserProfileReq, loadUserSettingsReq, loadUserStatsReq, loadUserSubscriptionsReq, putUserSubscriptionReq, restorePasswordRequestReq, restorePasswordRestoreReq, sendFreshChatRestoreIdReq, sendUserDataReq, setDepositBonusCodeReq, updateAuthDetailsProvidersReq, updateUserPasswordReq, updateBonusSettingsReq } from "./api/requests/player.js";
import { getSumsubTokenReq, getSumsubVerificationStatusReq } from "./api/requests/sumsub.js";
import { confirmUserLimitChangeReq, createNewUserLimitReq, deleteUserLimitReq, loadUserLimitsReq, updateUserLimitReq } from "./api/requests/userLimits.js";
import { loadDepositGiftsData } from "./gifts.js";
import { updateLocale } from "./localization.js";
async function loadPlayerFieldsInfo({ reload } = { reload: false }) {
  const commonStore = useCommon();
  const { playerFieldsInfo } = storeToRefs(commonStore);
  if (playerFieldsInfo.value && !reload) {
    return playerFieldsInfo.value;
  }
  const data = await loadPlayerFieldsInfoRequest();
  if (data) {
    commonStore.setPlayerFieldsInfo(data);
  }
}
async function loadBettingPlayerSettings() {
  try {
    const data = await loadBettingPlayerSettingsRequest();
    const { setBettingPlayerSettings } = useUserInfo();
    if (data) {
      setBettingPlayerSettings({
        oddsTypes: data.odds_types.available,
        selectedOddsType: data.odds_types.selected
      });
    }
  } catch (error) {
    log.error("LOAD_BETTING_PLAYER_SETTINGS_ERROR", error);
  }
}
async function loadSumsubStore() {
  const pinia = getActivePinia();
  const { useUserVerificationSumsub } = await import("../store/user/userVerificationSumsub.js");
  return useUserVerificationSumsub(pinia);
}
async function loadSecurityStore() {
  const pinia = getActivePinia();
  const { useUserSecurity } = await import("../store/user/userSecurity.js");
  return useUserSecurity(pinia);
}
async function loadSumsubToken(levelName) {
  const { setAccessToken } = await loadSumsubStore();
  const response = await getSumsubTokenReq(levelName);
  if (response?.access_token) {
    setAccessToken(response.access_token);
  }
  return response?.access_token || "";
}
async function loadSumsubVerificationStatus() {
  const userInfoStore = useUserInfo();
  const sumsubStore = await loadSumsubStore();
  const { getUserInfo } = storeToRefs(userInfoStore);
  const userId = getUserInfo.value.id;
  if (!userId) {
    log.error("LOAD_SUMSUB_STATUS_NO_USER_ID", "User ID is not available");
    return;
  }
  sumsubStore.setStatusLoading(true);
  try {
    const data = await getSumsubVerificationStatusReq(userId);
    if (data) {
      sumsubStore.setVerificationStatus(data);
    }
  } catch (err) {
    sumsubStore.setStatusError(err instanceof Error ? err.message : "Unknown error");
    log.error("LOAD_SUMSUB_VERIFICATION_STATUS_ERROR", err);
  } finally {
    sumsubStore.setStatusLoading(false);
  }
}
async function loadUserDocs({ reload = false } = {}) {
  const pinia = getActivePinia();
  const { useUserDocuments } = await import("../store/user/userDocuments.js");
  const userDocumentsStore = useUserDocuments(pinia);
  const { documents } = storeToRefs(userDocumentsStore);
  try {
    if (!reload && documents.value.length) {
      return documents.value;
    }
    const data = await loadDocuments();
    if (Array.isArray(data)) {
      userDocumentsStore.setDocuments(data);
      return data;
    }
  } catch (err) {
    log.error("LOAD_USER_DOCS_ERROR", err);
  }
}
async function uploadUserDoc({ file, description }) {
  try {
    await uploadDocuments(file, description);
    loadUserDocs({ reload: true });
  } catch (err) {
    log.error("UPLOAD_USER_DOC", err);
    throw err;
  }
}
async function deleteUserDoc(id) {
  try {
    await deleteDocument(id);
    await loadUserDocs({ reload: true });
  } catch (err) {
    log.error("DELETE_USER_DOC", err);
  }
}
async function loadUserGameHistory() {
  const pinia = getActivePinia();
  try {
    const { userGamesHistory } = await import("../store/user/userGamesHistory.js");
    const userGamesHistoryStore = userGamesHistory(pinia);
    const data = await loadUserGameHistoryReq();
    userGamesHistoryStore.setGamesHistory(data);
  } catch (err) {
    log.error("LOAD_USER_GAMES_HISTORY", err);
  }
}
async function setDepositBonusCode(code) {
  try {
    const { depositGiftsAll } = storeToRefs(useGiftsStore());
    await setDepositBonusCodeReq(code);
    loadUserProfile({ reload: true });
    await loadDepositGiftsData();
    return { promoIsValid: Boolean(depositGiftsAll.value.length) };
  } catch (err) {
    log.error("setDepositBonusCode", err);
  }
}
async function deleteDepositBonusCode() {
  try {
    await deleteDepositBonusCodeReq();
    loadUserProfile({ reload: true });
    loadDepositGiftsData();
  } catch (err) {
    log.error("deleteDepositBonusCode", err);
  }
}
async function useBonuses(data) {
  try {
    await updateBonusSettingsReq(data);
    loadUserProfile({ reload: true });
    return await loadDepositGiftsData();
  } catch (err) {
    log.error("useBonuses", err);
  }
}
async function activateUserCoupon(code) {
  try {
    const data = await activateUserCouponReq(code);
    return data.status;
  } catch (err) {
    log.error("activateUserCoupon", err);
  }
}
async function activateBettingCoupon(code) {
  return await activeCouponReq(code);
}
async function loadUserActiveSessions() {
  try {
    const { setUserActiveSessions } = await loadSecurityStore();
    const data = await loadUserActiveSessionsReq();
    setUserActiveSessions(data);
  } catch (err) {
    log.error("USER_SESSIONS", err);
  }
}
async function closeUserSessionById(sessionId) {
  const securityStorePending = loadSecurityStore();
  try {
    await closeUserSessionByIdReq(sessionId);
    const userSecurityStore = await securityStorePending;
    const { userActiveSessions } = storeToRefs(userSecurityStore);
    const activeSessions = userActiveSessions.value.filter(({ id }) => id !== sessionId);
    userSecurityStore.setUserActiveSessions(activeSessions);
  } catch (err) {
    log.error("CLOSE_USER_SESSION", err);
    throw err;
  }
}
async function updateUserPassword({ current_password, password, password_confirmation }) {
  try {
    return await updateUserPasswordReq({
      current_password,
      password,
      password_confirmation
    });
  } catch (err) {
    log.error("UPDATE_USER_PASSWORD", err);
    throw err;
  }
}
async function loadTwoFactor() {
  try {
    const { setTwoFactorData } = await loadSecurityStore();
    const { data, status } = await loadTwoFactorReq();
    if (status === 204) {
      return null;
    }
    setTwoFactorData(data);
    return data;
  } catch (err) {
    log.error("LOAD_TWO_FACTOR", err);
    throw err;
  }
}
async function activateTwoFactor(code) {
  const userSecurityStore = await loadSecurityStore();
  const { twoFactorData } = storeToRefs(userSecurityStore);
  try {
    const data = await activateTwoFactorReq(
      twoFactorData.value,
      code
    );
    userSecurityStore.setTwoFactorData(data);
    loadUserProfile({ reload: true });
    return data;
  } catch (err) {
    log.error("ACTIVATE_TWO_FACTOR", err);
    if (isApiError(err)) {
      throw err.response?.data;
    }
    throw err;
  }
}
async function deleteTwoFactor(code) {
  try {
    const data = await deleteTwoFactorReq(code);
    loadUserProfile({ reload: true });
    return data;
  } catch (err) {
    log.error("DELETE_TWO_FACTOR_ERROR", err);
    if (isApiError(err)) {
      throw err.response?.data;
    }
    throw err;
  }
}
async function loadUserSubscriptions({ reload = false }) {
  const userInfoStore = useUserInfo();
  const { getUserInfo: info, getUserSubscriptions: subscriptions } = storeToRefs(userInfoStore);
  if (!reload && subscriptions.value) {
    return Promise.resolve(subscriptions.value);
  }
  const data = await loadUserSubscriptionsReq();
  if (data) {
    userInfoStore.setUserSubscriptions(data);
    userInfoStore.setUserInfo({ ...info.value, subscriptions: data });
  }
  return data;
}
async function putUserSubscription(data) {
  await putUserSubscriptionReq(data);
  return loadUserSubscriptions({ reload: true });
}
async function loadUserSettings() {
  const userInfoStore = useUserInfo();
  const data = await loadUserSettingsReq();
  if (data) {
    userInfoStore.setUserSettings(data);
  }
  return data;
}
async function restorePasswordRequest(payload) {
  try {
    return await restorePasswordRequestReq(payload);
  } catch (err) {
    throw err.response;
  }
}
async function restorePasswordRestore(payload) {
  return await restorePasswordRestoreReq(payload);
}
async function confirmPlayer(token) {
  const userInfoStore = useUserInfo();
  const response = await confirmPlayerReq(token);
  userInfoStore.setUserData(response.data);
  return response;
}
async function confirmEmailResend(captcha) {
  const userInfoStore = useUserInfo();
  const { getUserInfo: info } = storeToRefs(userInfoStore);
  const dataForConfirm = {
    user: { email: info.value.email }
  };
  if (captcha) {
    dataForConfirm.user.captcha = captcha;
  }
  return await confirmEmailResendReg(dataForConfirm);
}
async function sendFreshChatRestoreId(restoreId, project) {
  const userInfoStore = useUserInfo();
  const {
    getUserInfo: info,
    getFreshChatRestoreIdLoaded: freshchatRestoreIdLoaded,
    getFreshChatRestoreId: freshchatRestoreId
  } = storeToRefs(userInfoStore);
  if (!freshchatRestoreIdLoaded.value || restoreId === freshchatRestoreId.value) {
    return;
  }
  userInfoStore.setFreshChatRestoreId(restoreId);
  userInfoStore.setFreshChatRestoreIdLoaded();
  await sendFreshChatRestoreIdReq(info.value.user_id, restoreId, project);
}
async function loadUserStats() {
  const userInfoStore = useUserInfo();
  const data = await loadUserStatsReq();
  if (data) {
    userInfoStore.setPlayerStats(data);
  }
  return data;
}
async function loadUserBonuses() {
  const userInfoStore = useUserInfo();
  const data = await loadUserBettingBonuses();
  if (data) {
    userInfoStore.setBettingBonuses(data);
  }
  return data;
}
async function loadAvailableBonusesStatus() {
  const userStatusesStore = useUserStatuses();
  const data = await loadAvailableBonusesReq();
  if (typeof data?.available_bonuses === "boolean") {
    userStatusesStore.setAvailableBonuses(data.available_bonuses);
  }
  return data;
}
async function updateAuthDetailsProviders(data) {
  const userInfoStore = useUserInfo();
  const response = await updateAuthDetailsProvidersReq(data);
  if (response?.status === 201) {
    userInfoStore.setUserData(response.data);
  }
  return response;
}
async function loadFreshChatRestoreId(project) {
  const userInfoStore = useUserInfo();
  const {
    getUserInfo: info
  } = storeToRefs(userInfoStore);
  userInfoStore.setFreshChatRestoreIdLoaded(false);
  const data = await loadFreshChatRestoreIdReq(info.value.user_id, project);
  const restoreId = data?.data?.restoreId;
  if (restoreId) {
    userInfoStore.setFreshChatRestoreId(restoreId.trim());
  }
  userInfoStore.setFreshChatRestoreIdLoaded();
}
async function sendUserData(data) {
  const userInfoStore = useUserInfo();
  const resp = await sendUserDataReq(data);
  userInfoStore.setUserInfoSavedFlag();
  await loadUserProfile({ reload: true });
  return resp;
}
async function checkUserState() {
  const userInfoStore = useUserInfo();
  const { getUserInfo } = storeToRefs(userInfoStore);
  const useCommonStore = useCommon();
  const stateFieldConfig = useCommonStore.getFieldsType(EnumContextFields.edition, EnumFormFields.state);
  const userState = getUserInfo.value.state;
  const userPostCode = getUserInfo.value.postal_code;
  if (stateFieldConfig && !userState && userPostCode) {
    const stateForEdit = getUnityConfig("user").getStateByCountry(getUserInfo.value.country, userPostCode);
    if (stateForEdit) {
      await sendUserData({
        context: "edition",
        player: { state: stateForEdit }
      });
    }
  }
}
async function loadUserProfile({ reload = false, route } = {}) {
  const multilang = useMultilangStore();
  const userInfoStore = useUserInfo();
  const { getUserInfo: info } = storeToRefs(userInfoStore);
  const profile = info.value;
  if (profile.id && !reload) {
    cioIdentifyUser(profile);
    return { data: profile };
  }
  if (!profile.id) {
    userInfoStore.updateUserInfo({ dataIsLoaded: false });
  }
  try {
    const response = await loadUserProfileReq();
    if (response) {
      userInfoStore.setUserData(response.data);
      const responseLang = response.data.language;
      if (responseLang !== multilang.getUserLocale && getUnityConfig("locales").availableLocales[responseLang] && response.data.id) {
        updateLocale({ lang: responseLang, route });
      }
      if (!response.data.id) {
        userInfoStore.setFreshChatRestoreIdLoaded();
        userInfoStore.toggleUserIsLogged(false);
        return;
      }
      userInfoStore.toggleUserIsLogged(true);
      await loadAvailableBonusesStatus();
      EventBus.$emit("user.data.received");
      EventBus.$emit("user.login", response.data);
      cioIdentifyUser(response.data);
      loadFreshChatRestoreId(getUnityConfig("app").project);
      loadPlayerFieldsInfo({ reload: true }).then(checkUserState);
    }
    return response;
  } finally {
    userInfoStore.updateUserInfo({
      dataUserLoadedOneTime: true,
      dataIsLoaded: true
    });
  }
}
async function changeUserToGroup(groupForAdding, groupForRemoving) {
  const userStore = useUserInfo();
  const { getUserStatuses } = storeToRefs(useUserStatuses());
  if (!groupForAdding && !groupForRemoving) {
    log.error("CHANGE_PLAYER_GROUP_EMPTY_PARAMS", {
      groupForAdding: String(groupForAdding),
      groupForRemoving: String(groupForRemoving)
    });
    return;
  }
  if (groupForAdding && groupForRemoving && String(groupForAdding) === String(groupForRemoving)) {
    log.error("CHANGE_PLAYER_GROUP_SAME_PARAMS", {
      groupForAdding: String(groupForAdding),
      groupForRemoving: String(groupForRemoving)
    });
    return;
  }
  const userGroupIds = getUserStatuses.value.map(({ id }) => String(id));
  const allowedToAddGroup = groupForAdding && !userGroupIds.includes(String(groupForAdding));
  const allowedToRemoveGroup = groupForRemoving && userGroupIds.includes(String(groupForRemoving));
  if (!allowedToAddGroup && !allowedToRemoveGroup) {
    return;
  }
  if (allowedToAddGroup) {
    userStore.addUserGroup({ id: groupForAdding, name: groupForAdding });
  }
  if (allowedToRemoveGroup) {
    userStore.removeUserGroup({ id: groupForRemoving, name: groupForRemoving });
  }
  await changePlayerGroup(
    allowedToAddGroup ? groupForAdding : null,
    allowedToRemoveGroup ? groupForRemoving : null
  );
}
async function loadUserManager() {
  const userStatusesStore = useUserStatuses();
  const { getUserManager, getUserGroups } = storeToRefs(userStatusesStore);
  if (getUserManager.value) {
    return getUserManager.value;
  }
  const manager = await loadManagersConfigReq(getUserGroups.value);
  if (manager) {
    userStatusesStore.setUserManager(manager);
  }
  return getUserManager.value;
}
async function loadUserLimits() {
  const pinia = getActivePinia();
  const { useUserLimits } = await import("../store/user/userLimits.js");
  const userLimitsStore = useUserLimits(pinia);
  try {
    const data = await loadUserLimitsReq();
    userLimitsStore.setUserLimits(data);
    return data;
  } catch (err) {
    log.error("LOAD_USER_LIMITS", err);
  }
}
async function createNewUserLimit(dataLimit) {
  try {
    await createNewUserLimitReq(dataLimit);
    return await loadUserLimits();
  } catch (err) {
    log.error("CREATE_NEW_USER_LIMIT", err);
    throw err;
  }
}
async function updateUserLimit(dataLimit) {
  try {
    await updateUserLimitReq(dataLimit);
    return await loadUserLimits();
  } catch (err) {
    log.error("UPDATE_USER_LIMIT", err);
    throw err;
  }
}
async function deleteUserLimit(limitId) {
  try {
    await deleteUserLimitReq(limitId);
    return await loadUserLimits();
  } catch (err) {
    log.error("DELETE_USER_LIMIT", err);
    throw err;
  }
}
async function confirmUserLimitChange(token) {
  try {
    return await confirmUserLimitChangeReq(token);
  } catch (err) {
    log.error("CONFIRM_USER_LIMIT_CHANGE", err);
    throw err;
  }
}
async function resetActiveDepositGift() {
  const giftsStore = useGiftsStore();
  const { activeDepositGiftGroupID } = storeToRefs(giftsStore);
  if (activeDepositGiftGroupID.value) {
    await changeUserToGroup(null, activeDepositGiftGroupID.value);
    giftsStore.setActiveDepositGift(null);
  }
}
async function userAccessCheck() {
  try {
    const userInfoStore = useUserInfo();
    const { getUserInfo } = storeToRefs(userInfoStore);
    const user = {
      email: getUserInfo.value?.email ?? null,
      phone: getUserInfo.value?.mobile_phone ?? null,
      first_name: getUserInfo.value?.first_name ?? null,
      last_name: getUserInfo.value?.last_name ?? null,
      country: getUserInfo.value?.country ?? null,
      dfpc: CoveryController.deviceFingerprint()
    };
    const response = await userAccessCheckReq(user);
    return response;
  } catch (error) {
    if (isHttpError(error)) {
      return error.response;
    }
  }
}
async function leadPlayerStartSeasonInfo() {
  const userInfo = useUserInfo();
  const { getIsLogged } = storeToRefs(userInfo);
  const { isVip } = storeToRefs(useUserStatuses());
  if (getIsLogged.value && isVip.value) {
    try {
      const data = await leadPlayerStartSeasonInfoReq();
      if (data) {
        userInfo.setUserSeasonStartPoints(data);
      }
    } catch (err) {
      log.error("PORTOFRANCO_VIP_STATUS_ERROR", err);
    }
  }
}
async function loadActiveSeason() {
  const configStore = useConfigStore();
  try {
    configStore.setLoadingActiveSeason(true);
    const data = await seasonsActiveReq();
    if (data) {
      configStore.setActiveSeason(data);
    } else {
      configStore.setActiveSeason(null);
    }
  } catch (err) {
    configStore.setActiveSeason(null);
    log.error("PORTOFRANCO_SEASONS_ACTIVE_ERROR", err);
  } finally {
    configStore.setLoadingActiveSeason(false);
  }
}
let depositInsuranceStatusLoad = null;
async function loadDepositInsuranceStatus() {
  if (depositInsuranceStatusLoad) {
    return depositInsuranceStatusLoad;
  }
  depositInsuranceStatusLoad = (async () => {
    const userInfo = useUserInfo();
    const giftsStore = useGiftsStore();
    const { getIsLogged, getUserCurrency } = storeToRefs(userInfo);
    const { isVip, userVipGroup } = storeToRefs(useUserStatuses());
    if (!getIsLogged.value) {
      giftsStore.setDepositInsuranceGift(void 0);
      return;
    }
    const eligibleForDepositInsurance = Boolean(isVip.value) && userVipGroup.value !== getUnityConfig("userStatuses").ironStatus;
    if (!eligibleForDepositInsurance) {
      giftsStore.setDepositInsuranceGift(void 0);
      return;
    }
    try {
      const data = await depositInsuranceStatusReq(getUserCurrency.value);
      if (data) {
        giftsStore.setDepositInsuranceGift(data);
      } else {
        giftsStore.setDepositInsuranceGift(void 0);
      }
    } catch (err) {
      log.error("PORTOFRANCO_DEPOSIT_INSURANCE_STATUS_ERROR", err);
      giftsStore.setDepositInsuranceGift(void 0);
    }
  })().finally(() => {
    depositInsuranceStatusLoad = null;
  });
  return depositInsuranceStatusLoad;
}
async function claimDepositInsurance() {
  const userInfo = useUserInfo();
  const { getUserCurrency } = storeToRefs(userInfo);
  return await depositInsuranceClaimReq(getUserCurrency.value);
}
export {
  activateBettingCoupon,
  activateTwoFactor,
  activateUserCoupon,
  changeUserToGroup,
  checkUserState,
  claimDepositInsurance,
  closeUserSessionById,
  confirmEmailResend,
  confirmPlayer,
  confirmUserLimitChange,
  createNewUserLimit,
  deleteDepositBonusCode,
  deleteTwoFactor,
  deleteUserDoc,
  deleteUserLimit,
  leadPlayerStartSeasonInfo,
  loadActiveSeason,
  loadAvailableBonusesStatus,
  loadBettingPlayerSettings,
  loadDepositInsuranceStatus,
  loadFreshChatRestoreId,
  loadPlayerFieldsInfo,
  loadSumsubToken,
  loadSumsubVerificationStatus,
  loadTwoFactor,
  loadUserActiveSessions,
  loadUserBonuses,
  loadUserDocs,
  loadUserGameHistory,
  loadUserLimits,
  loadUserManager,
  loadUserProfile,
  loadUserSettings,
  loadUserStats,
  loadUserSubscriptions,
  putUserSubscription,
  resetActiveDepositGift,
  restorePasswordRequest,
  restorePasswordRestore,
  sendFreshChatRestoreId,
  sendUserData,
  setDepositBonusCode,
  updateAuthDetailsProviders,
  updateUserLimit,
  updateUserPassword,
  uploadUserDoc,
  useBonuses,
  userAccessCheck
};
//# sourceMappingURL=user.js.map
