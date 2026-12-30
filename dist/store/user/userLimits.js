import { defineStore, storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { LIMIT_TYPE_COOLING_OFF, LIMIT_TYPE_DEPOSIT } from "../../consts/limits.js";
import { useCommon } from "../common.js";
import { useUserInfo } from "./userInfo.js";
const useUserLimits = defineStore("userLimits", () => {
  const { isCryptoCurrency } = useCommon();
  const limits = ref([]);
  const isOnlyFiatLimits = ref(false);
  const getUserLimits = computed(() => {
    return limits.value.map(({ ...limitItem }) => {
      if (limitItem.accounts) {
        const filteredAccounts = limitItem.accounts.filter(({ currency }) => !isCryptoCurrency(currency));
        return {
          ...limitItem,
          accounts: filteredAccounts
        };
      }
      return limitItem;
    });
  });
  const getLimits = computed(() => {
    return isOnlyFiatLimits.value ? getUserLimits.value : limits.value;
  });
  const isOneLimitReached = computed(() => {
    const specialType = [LIMIT_TYPE_COOLING_OFF];
    const { getUserCurrency: userCurr } = storeToRefs(useUserInfo());
    return Boolean(getLimits.value.length) && getLimits.value.some((limit) => {
      if (specialType.includes(limit.type)) {
        return true;
      }
      return limit.accounts?.some((acc) => {
        return limit.type !== LIMIT_TYPE_DEPOSIT && acc.currency === userCurr.value && acc.current_value_amount_cents <= 0 && acc.amount_cents - Math.abs(acc.current_value_amount_cents) <= 0;
      });
    });
  });
  const hasDepositLimit = computed(() => {
    const { getUserCurrency: userCurr } = storeToRefs(useUserInfo());
    return Boolean(getLimits.value.length) && getLimits.value.some((limit) => {
      return limit.accounts?.some((acc) => {
        return limit.type === LIMIT_TYPE_DEPOSIT && acc.currency === userCurr.value && acc.amount_cents - Math.abs(acc.current_value_amount_cents) <= 0;
      });
    });
  });
  const hasSomeReachedLimit = computed(() => {
    const specialType = [LIMIT_TYPE_COOLING_OFF];
    return Boolean(getLimits.value.length) && getLimits.value.some((limit) => {
      if (specialType.includes(limit.type)) {
        return true;
      }
      return limit.accounts?.some((acc) => {
        return acc.amount_cents - Math.abs(acc.current_value_amount_cents) <= 0;
      });
    });
  });
  function getLimitsByType(type) {
    return getLimits.value.filter((limitItem) => limitItem.type === type);
  }
  function setOnlyFiatLimits(value) {
    isOnlyFiatLimits.value = value;
  }
  function clearState() {
    limits.value = [];
  }
  function setUserLimits(newLimits) {
    limits.value = newLimits;
  }
  return {
    limits,
    getUserLimits,
    setUserLimits,
    getLimitsByType,
    isOneLimitReached,
    hasDepositLimit,
    hasSomeReachedLimit,
    setOnlyFiatLimits,
    clearState
  };
});
export {
  useUserLimits
};
//# sourceMappingURL=userLimits.js.map
