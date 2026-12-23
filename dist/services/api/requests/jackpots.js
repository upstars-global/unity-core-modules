import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadJackpotsList() {
  try {
    const { data } = await http().get("/api/jackpots");
    return data;
  } catch (error) {
    log.error("LOAD_JACKPOTS_LIST_ERROR", error);
  }
}
async function getJackpotWinnersReq() {
  try {
    const { data } = await http().get("/api/jackpot_wins");
    return data;
  } catch (err) {
    log.error("GET_JACKPOT_WINNERS_ERROR", err);
  }
}
export {
  getJackpotWinnersReq,
  loadJackpotsList
};
//# sourceMappingURL=jackpots.js.map
