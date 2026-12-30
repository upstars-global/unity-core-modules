import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadAllStatuses() {
  try {
    const { data } = await http().get("/api/info/statuses");
    return data;
  } catch (err) {
    log.error("LOAD_LEVELS_DATA_ERROR", err);
  }
}
export {
  loadAllStatuses
};
//# sourceMappingURL=statuses.js.map
