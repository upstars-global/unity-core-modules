import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { PAYMENT_HIDE_SOFORT } from "../consts/cashbox.js";
import { getUnityConfig } from "../core/registry.js";
import { TypeSystemPayment } from "../services/api/DTO/cashbox.js";
import { useUserStatuses } from "./user/userStatuses.js";
function filterPaymentsByGroup(paymentArray, userGroups, targetPaymentHide, targetUserHide) {
  if (!userGroups || !targetPaymentHide || !targetUserHide) {
    return paymentArray;
  }
  const hideSofortForUser = userGroups.includes(targetUserHide);
  return paymentArray.filter((paymentItem) => {
    return !(paymentItem.brand === targetPaymentHide && hideSofortForUser);
  });
}
const useCashboxStore = defineStore("cashboxStore", () => {
  const userStatuses = useUserStatuses();
  const paymentHistory = ref([]);
  const historyDeposits = ref([]);
  const historyPayouts = ref([]);
  const paymentSystems = ref([]);
  const payoutSystems = ref([]);
  const cashboxPresets = ref();
  const manageWithdraw = ref();
  const hasMorePages = ref({
    "": true,
    "deposit": true,
    "cashout": true
  });
  function resetHistory() {
    paymentHistory.value = [];
    historyDeposits.value = [];
    historyPayouts.value = [];
    hasMorePages.value = {
      "": true,
      "deposit": true,
      "cashout": true
    };
  }
  function setCashboxPresets(value) {
    cashboxPresets.value = value;
  }
  function setManageWithdraw(value) {
    manageWithdraw.value = value;
  }
  const getWithdrawRequests = computed(() => {
    return historyPayouts.value.filter((item) => {
      return item.recallable;
    });
  });
  const getPaymentSystems = computed(() => {
    return filterPaymentsByGroup(
      paymentSystems.value,
      userStatuses.getUserGroups,
      PAYMENT_HIDE_SOFORT,
      getUnityConfig("cashbox").hideSofortGroupId
    );
  });
  const getPayoutSystems = computed(() => {
    return filterPaymentsByGroup(
      payoutSystems.value,
      userStatuses.getUserGroups,
      PAYMENT_HIDE_SOFORT,
      getUnityConfig("cashbox").hideSofortGroupId
    );
  });
  function getSavedMethodsByType(type) {
    const payCollectionsByType = type === TypeSystemPayment.TYPE_SYSTEM_PAYOUT ? getPayoutSystems : getPaymentSystems;
    return payCollectionsByType.value.filter(({ savedProfiles }) => savedProfiles.length);
  }
  return {
    getWithdrawRequests,
    paymentHistory,
    historyDeposits,
    historyPayouts,
    manageWithdraw,
    paymentSystems,
    payoutSystems,
    hasMorePages,
    cashboxPresets,
    getPaymentSystems,
    getPayoutSystems,
    getSavedMethodsByType,
    resetHistory,
    setCashboxPresets,
    setManageWithdraw
  };
});
export {
  useCashboxStore
};
//# sourceMappingURL=cashboxStore.js.map
