import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { promoFilterAndSettings } from "../helpers/promoHelpers.js";
import { PromoType } from "../models/enums/tournaments.js";
const useLotteriesStore = defineStore("lotteriesStore", () => {
  const lotteriesList = ref([]);
  const lotteriesStatuses = ref([]);
  const currentLottery = ref(null);
  const getCommonTicketsBalance = computed(() => {
    return lotteriesStatuses.value.reduce((accumulator, item) => {
      return accumulator + item.tickets.length;
    }, 0);
  });
  const setLotteriesList = (list) => {
    lotteriesList.value = list;
  };
  const getLotteriesList = computed(() => {
    return promoFilterAndSettings(lotteriesList.value, PromoType.LOTTERY);
  });
  const getActiveLotteryList = computed(() => {
    return getLotteriesList.value.filter(({ in_progress: inProgress }) => {
      return inProgress;
    });
  });
  const getCurrentLottery = computed(() => {
    if (currentLottery.value) {
      return promoFilterAndSettings([currentLottery.value], PromoType.LOTTERY)?.[0] || null;
    }
    return null;
  });
  function setLotteriesStatuses(list) {
    lotteriesStatuses.value = list;
  }
  function clearLotteriesUserData() {
    lotteriesStatuses.value = [];
  }
  return {
    lotteriesList,
    lotteriesStatuses,
    setLotteriesStatuses,
    currentLottery,
    getCommonTicketsBalance,
    setLotteriesList,
    getLotteriesList,
    getActiveLotteryList,
    getCurrentLottery,
    clearLotteriesUserData
  };
});
export {
  useLotteriesStore
};
//# sourceMappingURL=lotteries.js.map
