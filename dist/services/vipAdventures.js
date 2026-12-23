import { storeToRefs } from "pinia";
import { log } from "../controllers/Logger.js";
import { loadVipAdventuresConfigFile, loadVipStatusProgress } from "./api/requests/vipAdventures.js";
import { useVipAdventures } from "../store/user/vipAdventures.js";
let loadVipAdventuresConfigPromise = null;
function useVipAdventuresService() {
  const {
    vipAdventuresFullConfig,
    vipAdventuresConfigFile,
    vipAdventuresVariables,
    userVipStatusProgress,
    userGroupForAdventure,
    isConfigLoaded
  } = storeToRefs(useVipAdventures());
  async function loadVipProgress() {
    try {
      const statusProgress = await loadVipStatusProgress();
      userVipStatusProgress.value = statusProgress;
      return statusProgress;
    } catch (err) {
      log.error("LOAD_VIP_PROGRESS_ERROR", err);
    }
  }
  async function loadVipAdventuresConfig() {
    if (vipAdventuresFullConfig.value) {
      isConfigLoaded.value = true;
      return;
    }
    if (loadVipAdventuresConfigPromise) {
      return await loadVipAdventuresConfigPromise;
    }
    loadVipAdventuresConfigPromise = loadVipAdventuresConfigFile().then((config) => {
      if (config) {
        vipAdventuresFullConfig.value = config;
      }
    }).catch((err) => {
      log.error("LOAD_VIP_ADVENTURES_CONFIG_ERROR", err);
    }).finally(() => {
      isConfigLoaded.value = true;
      loadVipAdventuresConfigPromise = null;
    });
    return await loadVipAdventuresConfigPromise;
  }
  return {
    loadVipProgress,
    loadVipAdventuresConfig
  };
}
export {
  useVipAdventuresService
};
//# sourceMappingURL=vipAdventures.js.map
