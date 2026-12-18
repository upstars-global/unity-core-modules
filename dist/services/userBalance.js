import { log } from "../controllers/Logger.js";
import { getUnityConfig } from "../core/registry.js";
import { selectUserWalletReq, loadUserBalanceReq } from "./api/requests/player.js";
import { loadUserProfile, loadUserLimits } from "./user.js";
import { useUserBalance } from "../store/user/userBalance.js";
function useUserBalanceService() {
  const { setUserBalance } = useUserBalance();
  async function loadUserBalance() {
    try {
      const balanceData = await loadUserBalanceReq();
      const disabledCurrencies = getUnityConfig("disabledCurrencies") ?? [];
      const filteredBalanceData = balanceData.filter((balanceItem) => !disabledCurrencies.includes(balanceItem.currency));
      setUserBalance(filteredBalanceData);
    } catch (err) {
      log.error("SERVICE_LOAD_USER_BALANCE_ERROR", err);
    }
  }
  async function selectUserWallet(currency) {
    try {
      await selectUserWalletReq(currency);
      return Promise.allSettled([
        loadUserProfile({ reload: true }),
        loadUserLimits(),
        loadUserBalance()
      ]);
    } catch (err) {
      log.error("SERVICE_SELECT_USER_WALLET_ERROR", err);
    }
  }
  return {
    loadUserBalance,
    selectUserWallet
  };
}
export {
  useUserBalanceService
};
//# sourceMappingURL=userBalance.js.map
