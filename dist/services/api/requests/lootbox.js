import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadMockLootboxWheelConfigs() {
  try {
    const { data } = await http().get(`${FE_API_PREFIX}/config/wheel-config`);
    return data;
  } catch (err) {
    log.error("LOAD_MOCK_SECTIONS_ROCKET_WHEEL_ERROR", err);
  }
}
async function loadMockLootboxWheelSegmentsConfigs() {
  try {
    const { data } = await http().get(`${FE_API_PREFIX}/config/wheel-config-segments`);
    return data;
  } catch (err) {
    log.error("LOAD_MOCK_SECTIONS_ROCKET_WHEEL_ERROR", err);
  }
}
async function getLootboxesReq() {
  try {
    const { data } = await http().get("/api/player/lootboxes");
    return data;
  } catch (err) {
    log.error("LOAD_LOOTBOXES_LIST_ERROR", err);
  }
}
async function activateLootboxReq(id) {
  try {
    const { data } = await http().post(`/api/player/lootboxes/${id}/activation`);
    return data;
  } catch (err) {
    log.error("LOAD_PRIZE_OF_LOOTBOX_ERROR", err);
  }
}
async function loadBetBonusReq(type, id) {
  try {
    const { data } = await http().get(`/api/v2/bonuses/${type}/${id}`, {
      headers: {
        "X-Api-Target": "sport"
      }
    });
    return data;
  } catch (err) {
    log.error("LOAD_BET_BONUS_ERROR", err);
  }
}
export {
  activateLootboxReq,
  getLootboxesReq,
  loadBetBonusReq,
  loadMockLootboxWheelConfigs,
  loadMockLootboxWheelSegmentsConfigs
};
//# sourceMappingURL=lootbox.js.map
