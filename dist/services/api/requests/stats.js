import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadWinnersReq() {
  try {
    const { data } = await http().get("/api/stats/winners/latest");
    return data;
  } catch (err) {
    log.error("LOAD_WINNERS_ERROR", err);
  }
}
export {
  loadWinnersReq
};
//# sourceMappingURL=stats.js.map
