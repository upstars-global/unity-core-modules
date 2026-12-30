import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
import { loadVipAdventuresConfigReq } from "./configs.js";
async function loadVipAdventuresConfigFile() {
  try {
    return await loadVipAdventuresConfigReq();
  } catch (err) {
    log.error("LOAD_VIP_ADVENTURES_CONFIG_FILE", err);
    throw err;
  }
}
async function loadVipStatusProgress() {
  try {
    const { data } = await http().get(
      `${FE_API_PREFIX}/jam/vip_status_progress`,
      {
        withCredentials: true
      }
    );
    return data;
  } catch (err) {
    log.error("LOAD_VIP_STATUS_PROGRESS", err);
    throw err;
  }
}
export {
  loadVipAdventuresConfigFile,
  loadVipStatusProgress
};
//# sourceMappingURL=vipAdventures.js.map
