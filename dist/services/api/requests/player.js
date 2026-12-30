import { v4 } from "uuid";
import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function changePlayerGroup(groupForAdding, groupForRemoving) {
  const bodyReq = {
    groups: {
      add: groupForAdding ? [String(groupForAdding)] : [],
      remove: groupForRemoving ? [String(groupForRemoving)] : []
    }
  };
  try {
    const response = await http().post("/api/player/groups", bodyReq);
    if (response?.status === 422) {
      throw response;
    }
  } catch (err) {
    log.error("CHANGE_PLAYER_GROUP_ERROR", bodyReq, err);
  }
}
async function loadPlayerPayments({ type = "", currency = "", page = 1, pageSize = 20 } = {}) {
  try {
    const filter = {
      ...currency && { currency },
      ...type && { type }
    };
    const payload = {
      page,
      page_size: pageSize,
      ...Object.keys(filter).length && { filter }
    };
    const { data } = await http().post(
      "/api/player/payments/with_pages",
      payload
    );
    return {
      // @ts-expect-error -- TS2339: Property 'data' does not exist on type '{}'.
      items: data?.data || [],
      // @ts-expect-error -- TS2339: Property 'pagination' does not exist on type '{}'.
      pagination: data?.pagination || { page: 1, per_page: pageSize, total_count: 0 }
    };
  } catch (err) {
    log.error("LOAD_PAYMENTS_HISTORY_ERROR", err);
    throw err;
  }
}
async function cancelWithdrawRequestByID(id) {
  try {
    const { data } = await http().post(
      `/api/player/payments/${id}/recall`
    );
    return data;
  } catch (err) {
    log.error("REMOVE_WITHDRAW_REQUEST_BY_ID", err);
    throw err;
  }
}
async function loadUserBalanceReq(compatibility = false) {
  try {
    const { data } = await http().get(
      "/api/player/accounts",
      {
        params: {
          compatibility
        }
      }
    );
    return data;
  } catch (err) {
    log.error("LOAD_USER_BALANCE_ERROR", err);
    throw err;
  }
}
async function selectUserWalletReq(currency) {
  try {
    await http().post("/api/player/accounts", {
      currency
    });
  } catch (err) {
    log.error("SELECT_USER_WALLET_ERROR", err);
    throw err;
  }
}
async function putUserSubscriptionReq(data) {
  try {
    await http().put("/api/subscriptions", data);
  } catch (err) {
    log.error("PUT_USER_SUBSCRIPTIONS_ERROR", err);
    throw err;
  }
}
async function loadUserProfileReq() {
  try {
    return await http().get("/api/player");
  } catch (err) {
    log.error("LOAD_USER_PROFILE_ERROR", err);
  }
}
async function loadUserSettingsReq() {
  try {
    const { data } = await http().get("/api/player/settings");
    return data;
  } catch (err) {
    log.error("GET_USER_SETTINGS_ERROR", err);
  }
}
async function sendUserDataReq(data) {
  try {
    return await http().patch("/api/player", data);
  } catch (err) {
    log.error("SEND_USER_DATA_ERROR", err);
    throw err;
  }
}
async function restorePasswordRequestReq(payload) {
  try {
    const { data } = await http().post("/api/users/password", payload);
    return data;
  } catch (err) {
    log.error("RESTORE_PASSWORD_REQUEST_ERROR", err);
    throw err.response;
  }
}
async function restorePasswordRestoreReq(payload) {
  try {
    const { data } = await http().put("/api/users/password", payload);
    return data;
  } catch (err) {
    log.error("RESTORE_PASSWORD_RESTORE_ERROR", err);
    throw err;
  }
}
async function confirmPlayerReq(token) {
  try {
    return await http().get(`/api/users/confirmation?confirmation_token=${token}`);
  } catch (err) {
    log.error("CONFIRM_PLAYER_ERROR", err);
    throw err;
  }
}
async function confirmEmailResendReg(dataForConfirm) {
  try {
    return await http().post("/api/users/confirmation", dataForConfirm);
  } catch (err) {
    log.error("CONFIRM_EMAIL_RESEND_ERROR", err);
    throw err;
  }
}
async function getAuthProvidersReq() {
  try {
    const { data } = await http().get("/api/info/auth_providers");
    return data;
  } catch (err) {
    log.error("GET_AUTH_PROVIDERS_ERROR", err);
  }
}
async function getUserAuthProvidersReq() {
  try {
    const { data } = await http().get("/api/auth_providers");
    return data;
  } catch (err) {
    log.error("GET_USER_AUTH_PROVIDERS_ERROR", err);
  }
}
async function disconnectAuthProviderReq(id) {
  try {
    const data = await http().delete(`/api/auth_providers/${id}`);
    return data;
  } catch (err) {
    log.error("DISCONNECT_AUTH_PROVIDER_ERROR", err);
  }
}
async function updateAuthDetailsProvidersReq(data) {
  try {
    return await http().post("/api/auth_providers/update_details", data);
  } catch (err) {
    log.error("UPDATE_AUTH_DETAILS_PROVIDERS_ERROR", err);
  }
}
async function loadFreshChatRestoreIdReq(id, project) {
  try {
    const { data } = await http().post(`${FE_API_PREFIX}/restore-id/get`, {
      data: {
        internalId: String(id),
        project
      },
      requestId: v4(),
      type: "Api.V1.RestoreId.Get"
    });
    return data;
  } catch (err) {
    log.error("LOAD_FRESHCHAT_RESTORE_ID_ERROR", err);
  }
}
async function sendFreshChatRestoreIdReq(userId, restoreId, project) {
  try {
    await http().post(`${FE_API_PREFIX}/restore-id/set`, {
      data: {
        restoreId,
        internalId: String(userId),
        project
      },
      requestId: v4(),
      type: "Api.V1.RestoreId.Set"
    });
  } catch (err) {
    log.error("SET_FRESHCHAT_RESTORE_ID_ERROR", err);
  }
}
async function loadUserSubscriptionsReq() {
  try {
    const { data } = await http().get("/api/subscriptions");
    return data;
  } catch (err) {
    log.error("LOAD_USER_SUBSCRIPTIONS_ERROR", err);
  }
}
async function loadUserStatsReq() {
  try {
    const { data } = await http().get("api/player/stats");
    return data;
  } catch (err) {
    log.error("LOAD_USER_STATS_ERROR", err);
  }
}
async function loadUserBettingBonuses() {
  try {
    const { data } = await http().get("/api/v2/bonuses", {
      headers: {
        "X-Api-Target": "sport"
      }
    });
    return data;
  } catch (err) {
    log.error("LOAD_USER_BETTING_BONUSES_ERROR", err);
  }
}
async function loadAvailableBonusesReq() {
  try {
    const { data } = await http().get("/api/bonuses/available_bonuses");
    return data;
  } catch (err) {
    log.error("LOAD_AVAILABLE_BONUSES_REQ_ERROR", err);
  }
}
async function loadPlayerFieldsInfoRequest() {
  try {
    const { data } = await http().get("/api/info/player_fields");
    return data;
  } catch (err) {
    log.error("LOAD_PLAYER_FIELDS_INFO", err);
    throw err;
  }
}
async function loadBettingPlayerSettingsRequest() {
  try {
    const { data } = await http().get("/api/v2/settings", {
      headers: {
        "X-Api-Target": "sport"
      }
    });
    return data;
  } catch (err) {
    log.error("LOAD_BETTING_PLAYER_SETTINGS_REQUEST_ERROR", err);
  }
}
async function loadUserGameHistoryReq() {
  try {
    const { data } = await http().get("/api/player/games");
    return data;
  } catch (err) {
    log.error("LOAD_USER_GAME_HISTORY_REQ_ERROR", err);
    throw err;
  }
}
async function setDepositBonusCodeReq(code) {
  try {
    await http().patch("/api/player/set_bonus_code", {
      deposit_bonus_code: code
    });
  } catch (err) {
    log.error("SET_DEPOSIT_BONUS_CODE_REQ_ERROR", err);
    throw err;
  }
}
async function deleteDepositBonusCodeReq() {
  try {
    await http().delete("/api/player/clear_bonus_code");
  } catch (err) {
    log.error("DELETE_DEPOSIT_BONUS_CODE_REQ_ERROR", err);
    throw err;
  }
}
async function updateBonusSettingsReq(data) {
  try {
    await http().patch("/api/player/update_bonus_settings", data);
  } catch (err) {
    log.error("UPDATE_BONUS_SETTINGS_REQ_ERROR", err);
    throw err;
  }
}
async function activateUserCouponReq(code) {
  try {
    const { data } = await http().post("/api/bonuses/coupon", {
      coupon_code: code
    });
    return data;
  } catch (err) {
    log.error("ACTIVATE_USER_COUPON_REQ_ERROR", err);
    throw err;
  }
}
async function loadUserActiveSessionsReq() {
  try {
    const { data } = await http().get("/api/player/sessions");
    return data;
  } catch (err) {
    log.error("LOAD_USER_ACTIVE_SESSIONS_REQ_ERROR", err);
    throw err;
  }
}
async function closeUserSessionByIdReq(sessionId) {
  try {
    await http().delete(`/api/player/sessions/${sessionId}`);
  } catch (err) {
    log.error("CLOSE_USER_SESSION_BY_ID_REQ_ERROR", err);
    throw err;
  }
}
async function updateUserPasswordReq(data) {
  try {
    return await http().put("/api/users", {
      user: data
    });
  } catch (err) {
    log.error("UPDATE_USER_PASSWORD_REQ_ERROR", err);
    throw err;
  }
}
async function loadTwoFactorReq() {
  try {
    const { data, status } = await http().get("/api/v2/player/two_factor");
    return { data, status };
  } catch (err) {
    log.error("LOAD_TWO_FACTOR_REQ_ERROR", err);
    throw err;
  }
}
async function activateTwoFactorReq(twoFactor, code) {
  try {
    const payload = {
      two_factor: {
        otp_secret: twoFactor.otp_secret,
        authentication_code: code
      }
    };
    const { data } = await http().post("/api/v2/player/two_factor", payload);
    return data;
  } catch (err) {
    log.error("ACTIVATE_TWO_FACTOR_REQ_ERROR", err);
    throw err;
  }
}
async function deleteTwoFactorReq(code) {
  try {
    const { data } = await http().delete("/api/v2/player/two_factor", {
      data: {
        two_factor: {
          authentication_code: code
        }
      }
    });
    return data;
  } catch (err) {
    log.error("DELETE_TWO_FACTOR_REQ_ERROR", err);
    throw err;
  }
}
async function leadPlayerStartSeasonInfoReq() {
  try {
    const { data } = await http().get(`${FE_API_PREFIX}/pf/compoints/season-start-get`);
    return data;
  } catch (error) {
    log.error("PORTOFRANCO_VIP_STATUS_REQ_ERROR", error);
  }
}
async function seasonsActiveReq() {
  try {
    const { data } = await http().get(`${FE_API_PREFIX}/pf/seasons/active`);
    return data?.season;
  } catch (error) {
    log.error("PORTOFRANCO_SEASONS_ACTIVE_REQ_ERROR", error);
  }
}
async function depositInsuranceStatusReq(currency) {
  try {
    const { data } = await http().get(
      `${FE_API_PREFIX}/pf/bonuses/deposit-insurance/status`,
      { params: { currency } }
    );
    return data;
  } catch (error) {
    log.error("PORTOFRANCO_DEPOSIT_INSURANCE_STATUS_ERROR", error);
  }
}
async function depositInsuranceClaimReq(currency) {
  try {
    const { data } = await http().post(
      `${FE_API_PREFIX}/pf/bonuses/deposit-insurance/claim`,
      {},
      { params: { currency } }
    );
    return data;
  } catch (error) {
    log.error("PORTOFRANCO_DEPOSIT_INSURANCE_CLAIM_ERROR", error);
    throw error;
  }
}
export {
  activateTwoFactorReq,
  activateUserCouponReq,
  cancelWithdrawRequestByID,
  changePlayerGroup,
  closeUserSessionByIdReq,
  confirmEmailResendReg,
  confirmPlayerReq,
  deleteDepositBonusCodeReq,
  deleteTwoFactorReq,
  depositInsuranceClaimReq,
  depositInsuranceStatusReq,
  disconnectAuthProviderReq,
  getAuthProvidersReq,
  getUserAuthProvidersReq,
  leadPlayerStartSeasonInfoReq,
  loadAvailableBonusesReq,
  loadBettingPlayerSettingsRequest,
  loadFreshChatRestoreIdReq,
  loadPlayerFieldsInfoRequest,
  loadPlayerPayments,
  loadTwoFactorReq,
  loadUserActiveSessionsReq,
  loadUserBalanceReq,
  loadUserBettingBonuses,
  loadUserGameHistoryReq,
  loadUserProfileReq,
  loadUserSettingsReq,
  loadUserStatsReq,
  loadUserSubscriptionsReq,
  putUserSubscriptionReq,
  restorePasswordRequestReq,
  restorePasswordRestoreReq,
  seasonsActiveReq,
  selectUserWalletReq,
  sendFreshChatRestoreIdReq,
  sendUserDataReq,
  setDepositBonusCodeReq,
  updateAuthDetailsProvidersReq,
  updateBonusSettingsReq,
  updateUserPasswordReq
};
//# sourceMappingURL=player.js.map
