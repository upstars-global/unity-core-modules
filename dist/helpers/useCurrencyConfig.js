import { storeToRefs } from "pinia";
import { computed } from "vue";
import { useCommon } from "../store/common.js";
import { useUserInfo } from "../store/user/userInfo.js";
import { useUserStatuses } from "../store/user/userStatuses.js";
function useCurrencyConfig() {
  const { currencyConfig } = storeToRefs(useCommon());
  const { getUserCurrency } = storeToRefs(useUserInfo());
  const { getUserGroups } = storeToRefs(useUserStatuses());
  const userCurrencyConfig = computed(() => {
    if (!currencyConfig.value) {
      return null;
    }
    const { default: defaultConfig, ...configGroups } = currencyConfig.value;
    const userCurrency = getUserCurrency.value;
    const defaultCurrencyConfig = defaultConfig?.[userCurrency] ?? null;
    const configGroupsKeys = Object.keys(configGroups);
    if (defaultCurrencyConfig && configGroupsKeys.length > 0) {
      const userGroups = getUserGroups.value;
      const filteredUserGroups = userGroups.filter((userGroup2) => configGroupsKeys.includes(String(userGroup2)));
      if (!filteredUserGroups.length || filteredUserGroups.length > 1) {
        return defaultCurrencyConfig;
      }
      const [userGroup] = filteredUserGroups;
      if (userGroup) {
        const groupCurrencyConfig = configGroups[String(userGroup)]?.[userCurrency];
        if (groupCurrencyConfig) {
          return { ...defaultCurrencyConfig, ...groupCurrencyConfig };
        }
      }
    }
    return defaultCurrencyConfig;
  });
  const roundAmount = (amount, precision) => Number(amount.toFixed(precision));
  function increaseAmount(amount, steps, precision = 0) {
    if (amount < steps[0].min) {
      return steps[0].min;
    }
    for (let i = 0; i < steps.length; i++) {
      const { min, max, step } = steps[i];
      if (amount >= min && amount < Number(max)) {
        let candidate = roundAmount(Math.ceil(amount / step) * step, precision);
        if (candidate > amount) {
          return candidate;
        }
        candidate = candidate + step < Number(max) ? candidate + step : Number(max);
        return roundAmount(candidate, precision);
      }
    }
    return roundAmount(amount, precision);
  }
  function decreaseAmount(amount, steps, precision = 0) {
    for (let i = 0; i < steps.length; i++) {
      const { min, max, step } = steps[i];
      if (amount >= min && amount < Number(max)) {
        const candidate = roundAmount(Math.floor(amount / step) * step, precision);
        if (candidate < min) {
          return min;
        }
        if (candidate < amount) {
          return candidate;
        }
        let newAmount;
        if (candidate - step >= min) {
          newAmount = candidate - step;
        } else {
          newAmount = i > 0 ? Number(steps[i - 1].max) - steps[i - 1].step : min;
        }
        return roundAmount(newAmount, precision);
      }
    }
    return roundAmount(amount, precision);
  }
  return {
    increaseAmount,
    decreaseAmount,
    userCurrencyConfig
  };
}
export {
  useCurrencyConfig
};
//# sourceMappingURL=useCurrencyConfig.js.map
