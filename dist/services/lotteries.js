import { storeToRefs } from "pinia";
import { isExistData } from "../helpers/isExistData.js";
import { useLotteriesStore } from "../store/lotteries.js";
import { loadLotteriesListReq, getLotteryByIDReq, getLotteryStatusByIDReq, loadLotteriesStatusesReq } from "./api/requests/lotteries.js";
async function loadLotteriesList() {
  const lotteriesStore = useLotteriesStore();
  if (isExistData(lotteriesStore.lotteriesList)) {
    return;
  }
  const data = await loadLotteriesListReq();
  if (data) {
    lotteriesStore.setLotteriesList(data);
  }
}
async function loadLotteryStatuses() {
  const lotteriesStore = useLotteriesStore();
  const { lotteriesStatuses } = storeToRefs(lotteriesStore);
  const data = await loadLotteriesStatusesReq();
  if (data) {
    const existingIds = new Set(lotteriesStatuses.value.map((item) => item.lottery_id));
    const uniqueStatuses = data.filter((item) => !existingIds.has(item.lottery_id));
    lotteriesStore.setLotteriesStatuses([
      ...lotteriesStatuses.value,
      ...uniqueStatuses
    ]);
  }
}
async function loadLotteryByID(id) {
  const { currentLottery } = storeToRefs(useLotteriesStore());
  if (currentLottery.value?.id === id) {
    return currentLottery.value;
  }
  currentLottery.value = null;
  const data = await getLotteryByIDReq(id);
  if (data) {
    currentLottery.value = data;
  }
  return currentLottery.value;
}
async function loadLotteryStatusByID(id) {
  const lotteriesStore = useLotteriesStore();
  const { lotteriesStatuses } = storeToRefs(lotteriesStore);
  const data = await getLotteryStatusByIDReq(id);
  if (data) {
    lotteriesStore.setLotteriesStatuses([
      ...lotteriesStatuses.value.filter(({ lottery_id }) => lottery_id !== data.lottery_id),
      data
    ]);
  }
}
export {
  loadLotteriesList,
  loadLotteryByID,
  loadLotteryStatusByID,
  loadLotteryStatuses
};
//# sourceMappingURL=lotteries.js.map
