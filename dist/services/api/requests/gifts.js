import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function getPlayerBonusesReq() {
  try {
    const { data } = await http().get("/api/player/bonuses");
    return data;
  } catch (err) {
    log.error("GET_PLAYER_BONUSES_REQUEST_ERROR", err);
    throw err;
  }
}
async function getPlayerFreespinsReq() {
  try {
    const { data } = await http().get("/api/player/freespins");
    return data;
  } catch (err) {
    log.error("GET_PLAYER_FREESPINS_REQUEST_ERROR", err);
    throw err;
  }
}
async function getDepositBonusesReq() {
  try {
    const { data } = await http().get("/api/bonuses/deposit");
    return data;
  } catch (err) {
    log.error("GET_DEPOSIT_BONUSES_REQUEST_ERROR", err);
    throw err;
  }
}
async function getRegistrationBonusesReq() {
  try {
    const { data } = await http().get("/api/bonuses/registration");
    return data;
  } catch (err) {
    log.error("GET_REGISTRATION_BONUSES_REQUEST_ERROR", err);
    throw err;
  }
}
function cancelFreespinsReq(id) {
  return http().delete(`/api/player/freespins/${id}`);
}
function cancelBonusesReq(id) {
  return http().delete(`/api/player/bonuses/${id}`);
}
function activateFreespinsReq(id) {
  return http().post(`/api/player/freespins/${id}/activation`);
}
function activateBonusesReq(id) {
  return http().post(`/api/player/bonuses/${id}/activation`);
}
function cancelDepositBonusesReq(id) {
  return http().delete(`/api/bonuses/deposit/${id}`);
}
function cancelRegistrationBonusesReq(id) {
  return http().delete(`/api/bonuses/registration/${id}`);
}
function cancelInfoBonusesReq(id) {
  return http().get(`/api/player/bonuses/${id}/cancel_info`);
}
export {
  activateBonusesReq,
  activateFreespinsReq,
  cancelBonusesReq,
  cancelDepositBonusesReq,
  cancelFreespinsReq,
  cancelInfoBonusesReq,
  cancelRegistrationBonusesReq,
  getDepositBonusesReq,
  getPlayerBonusesReq,
  getPlayerFreespinsReq,
  getRegistrationBonusesReq
};
//# sourceMappingURL=gifts.js.map
