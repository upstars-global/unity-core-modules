import { defineStore, storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { useCommon } from "../common.js";
import { useUserInfo } from "../user/userInfo.js";
const useStatusCompPointsStore = defineStore("statusCompPointsStore", () => {
  const { getUserCurrency } = storeToRefs(useUserInfo());
  const compPoints = ref(null);
  const ratesMoney = ref([]);
  const getUserCompPoints = computed(() => {
    return compPoints.value?.chargeable?.points;
  });
  const getCompPoints = computed(() => {
    return compPoints.value;
  });
  const getChargeableBalance = computed(() => {
    if (!compPoints.value?.chargeable) {
      return 0;
    }
    return compPoints.value.chargeable.points;
  });
  const getStatusBalance = computed(() => {
    if (!compPoints.value?.persistent) {
      return 0;
    }
    return compPoints.value?.persistent.points;
  });
  const getCompPointsRate = computed(() => {
    const currency = getUserCurrency.value;
    const { getDefaultCurrency } = storeToRefs(useCommon());
    const rates = ratesMoney.value[0]?.rates || [];
    const currentRate = rates.find((rateItem) => {
      return rateItem.currency === currency;
    });
    const defaultRate = rates.find((rateItem) => {
      return rateItem.currency === getDefaultCurrency.value;
    });
    return currentRate || defaultRate || rates[0] || {};
  });
  function setRatesMoney(rates) {
    ratesMoney.value = rates;
  }
  function updateCompPoints(data) {
    compPoints.value = data;
  }
  function clearState() {
    compPoints.value = null;
  }
  return {
    getUserCompPoints,
    getCompPointsRate,
    getChargeableBalance,
    updateCompPoints,
    getCompPoints,
    setRatesMoney,
    getStatusBalance,
    clearState
  };
});
export {
  useStatusCompPointsStore
};
//# sourceMappingURL=statusCompPointsStore.js.map
