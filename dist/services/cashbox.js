import { storeToRefs } from "pinia";
import { log } from "../controllers/Logger.js";
import { getUnityConfig } from "../core/registry.js";
import { EventBus } from "../plugins/EventBus.js";
import { useUserBalanceService } from "./userBalance.js";
import { useCashboxStore } from "../store/cashboxStore.js";
import { useCommon } from "../store/common.js";
import { useUserInfo } from "../store/user/userInfo.js";
import { ActionsTransaction } from "./api/DTO/cashbox.js";
import { loadManageWithdrawConfigReq, loadCashboxPresetsReq } from "./api/requests/configs.js";
import { cancelWithdrawRequestByID, loadPlayerPayments } from "./api/requests/player.js";
import { usePaymentsAPI } from "./paymentsAPI.js";
function useCashBoxService() {
  const {
    paymentHistory,
    historyDeposits,
    historyPayouts,
    paymentSystems,
    payoutSystems,
    hasMorePages
  } = storeToRefs(useCashboxStore());
  const { isExistPaymentsAPI, getPaymentMethods, resetCache } = usePaymentsAPI();
  async function loadPlayerPaymentsHistory(payload = {}) {
    const { type = "", page = 1, pageSize = 20 } = payload;
    const { items, pagination } = await loadPlayerPayments({ type, page, pageSize });
    const isFirstPage = page === 1;
    if (type === ActionsTransaction.DEPOSIT) {
      historyDeposits.value = isFirstPage ? items : [...historyDeposits.value, ...items];
    } else if (type === ActionsTransaction.CASHOUT) {
      historyPayouts.value = isFirstPage ? items : [...historyPayouts.value, ...items];
    } else {
      paymentHistory.value = isFirstPage ? items : [...paymentHistory.value, ...items];
      historyDeposits.value = paymentHistory.value.filter((item) => item.action === ActionsTransaction.DEPOSIT);
      historyPayouts.value = paymentHistory.value.filter((item) => item.action === ActionsTransaction.CASHOUT);
    }
    const hasMore = pagination.page * pagination.per_page < pagination.total_count;
    hasMorePages.value[type] = hasMore;
    return { hasMore };
  }
  async function removeWithdrawRequestById(id) {
    const { loadUserBalance } = useUserBalanceService();
    await cancelWithdrawRequestByID(id);
    loadPlayerPaymentsHistory();
    loadUserBalance();
  }
  async function getPaymentsApiMethods(currencyCode, counter = 0) {
    const PAYMENTS_ACTIONS = [ActionsTransaction.DEPOSIT, ActionsTransaction.CASHOUT];
    const [depositMethods, cashoutMethods] = await Promise.all(
      PAYMENTS_ACTIONS.map((paymentAction) => {
        return getPaymentMethods(currencyCode, paymentAction);
      })
    );
    if ((!depositMethods.length || !cashoutMethods.length) && counter < 3) {
      return getPaymentsApiMethods(currencyCode, counter + 1);
    }
    return [depositMethods, cashoutMethods];
  }
  async function loadPaymentMethods({ reload } = { reload: false }) {
    if (!isExistPaymentsAPI()) {
      return;
    }
    const { getUserInfo: userInfo } = storeToRefs(useUserInfo());
    const { getDefaultCurrency } = storeToRefs(useCommon());
    const currencyCode = userInfo.value.currency || getDefaultCurrency.value;
    try {
      if (reload) {
        await resetCache();
      }
      const [depositMethods, cashoutMethods] = await getPaymentsApiMethods(currencyCode);
      const { srcPaymentImage } = getUnityConfig("cashbox");
      paymentSystems.value = depositMethods.map(srcPaymentImage);
      payoutSystems.value = cashoutMethods.map(srcPaymentImage);
      EventBus.$emit("payment.methods.loaded");
    } catch (err) {
      log.error("LOAD_PAYMENT_METHODS_ERROR", err);
    }
  }
  async function loadCashboxPresets() {
    try {
      const cashboxStore = useCashboxStore();
      const data = await loadCashboxPresetsReq();
      cashboxStore.setCashboxPresets(data);
    } catch (err) {
      log.error("LOAD_CASHBOX_PRESETS_ERROR", err);
    }
  }
  async function loadManageWithdrawConfig() {
    try {
      const cashboxStore = useCashboxStore();
      const data = await loadManageWithdrawConfigReq();
      cashboxStore.setManageWithdraw(data);
    } catch (err) {
      log.error("LOAD_MANAGE_WITHDRAW_CONFIG_ERROR", err);
    }
  }
  return {
    loadPlayerPaymentsHistory,
    removeWithdrawRequestById,
    getPaymentsApiMethods,
    loadPaymentMethods,
    loadCashboxPresets,
    loadManageWithdrawConfig
  };
}
export {
  useCashBoxService
};
//# sourceMappingURL=cashbox.js.map
