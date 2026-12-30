import { storeToRefs } from "pinia";
import { log } from "../controllers/Logger.js";
import { isExistData } from "../helpers/isExistData.js";
import { useJackpots } from "../store/jackpots.js";
import { useJackpotWinners } from "../store/winnersJackpot.js";
import { getJackpotWinnersReq, loadJackpotsList } from "./api/requests/jackpots.js";
async function loadJackpots() {
  const jackpotsStore = useJackpots();
  const { jackpotsList } = storeToRefs(jackpotsStore);
  if (isExistData(jackpotsList.value)) {
    return jackpotsList.value;
  }
  const data = await loadJackpotsList();
  if (data) {
    jackpotsStore.setJackpotsList(data);
  }
  return data;
}
async function getJackpotWinners() {
  try {
    const winnersStore = useJackpotWinners();
    const data = await getJackpotWinnersReq();
    if (!data) {
      return;
    }
    winnersStore.setWinnersData(data);
  } catch (err) {
    log.error("GET_JACKPOT_WINNERS_ERROR", err);
  }
}
export {
  getJackpotWinners,
  loadJackpots
};
//# sourceMappingURL=jackpots.js.map
