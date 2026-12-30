import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadLotteriesListReq() {
  try {
    const { data } = await http().get("/api/lotteries");
    return data;
  } catch (err) {
    log.error("LOAD_LOTTERIES_LIST_ERROR", err);
  }
}
async function loadLotteriesStatusesReq() {
  try {
    const { data } = await http().get("/api/lotteries/statuses");
    return data;
  } catch (err) {
    log.error("LOAD_LOTTERY_STATUSES_ERROR", err);
  }
}
async function getLotteryByIDReq(id) {
  try {
    const { data } = await http().get(`/api/lotteries/${id}`);
    return data;
  } catch (err) {
    log.error("LOAD_LOTTERY_BY_SLUG_ERROR", err);
  }
}
async function getLotteryStatusByIDReq(id) {
  try {
    const { data } = await http().get(`/api/lotteries/${id}/status`);
    return data;
  } catch (err) {
    log.error("SET_LOTTERY_STATUS_BY_ID_ERROR", err);
  }
}
export {
  getLotteryByIDReq,
  getLotteryStatusByIDReq,
  loadLotteriesListReq,
  loadLotteriesStatusesReq
};
//# sourceMappingURL=lotteries.js.map
