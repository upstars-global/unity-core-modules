import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function gameStartObserve(data) {
  try {
    await http().post(`${FE_API_PREFIX}/game-start-performance`, data);
  } catch (err) {
    log.error("GAME_START_OBSERVE", err);
  }
}
export {
  gameStartObserve
};
//# sourceMappingURL=performance.js.map
