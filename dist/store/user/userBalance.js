import { defineStore, storeToRefs } from "pinia";
import { toRefs, ref, computed } from "vue";
import { currencyView } from "../../helpers/currencyHelper.js";
import { useCommon } from "../common.js";
import { useGiftsStore } from "../gifts.js";
import { useSettings } from "../settings.js";
import { useUserInfo } from "./userInfo.js";
const handleBets = "handle_bets";
const PERCENTS = 100;
const useUserBalance = defineStore("userBalance", () => {
  const userStore = useUserInfo();
  const { getSubunitsToUnitsByCode } = useUserInfo();
  const { getUserCurrency } = storeToRefs(userStore);
  const {
    getCurrencyFiat,
    getCurrencyCrypto,
    isCryptoCurrency
  } = toRefs(useCommon());
  const { isCryptoDomain } = storeToRefs(useSettings());
  const balance = ref([]);
  const userCurrency = computed(() => {
    return getUserCurrency.value;
  });
  const userWallets = computed(() => balance.value.filter((walletItem) => {
    return walletItem.active;
  }));
  const getUserCashoutBalance = computed(() => {
    const balanceSelectedCurrency = balance.value.find((item) => {
      return item.currency === userCurrency.value;
    });
    if (balanceSelectedCurrency) {
      return balanceSelectedCurrency.available_to_cashout_cents;
    }
    return 0;
  });
  const getUserRealBalanceNormalise = computed(() => {
    return currencyView(
      getUserCashoutBalance.value,
      userCurrency.value,
      null,
      // @ts-expect-error -- TS2345: Argument of type 'string' is not assignable to parameter of type 'Currencies | undefined'.
      getSubunitsToUnitsByCode(userCurrency.value)
    );
  });
  const getUserBonusBalance = computed(() => {
    return getUserCommonBalance.value - getUserCashoutBalance.value;
  });
  const getUserBonusBalanceNormalize = computed(() => {
    return currencyView(
      getUserBonusBalance.value,
      userCurrency.value,
      null,
      // @ts-expect-error -- TS2345: Argument of type 'string' is not assignable to parameter of type 'Currencies | undefined'.
      getSubunitsToUnitsByCode(userCurrency.value)
    );
  });
  const getUserCommonBalance = computed(() => {
    const commonBalance = balance.value.find((item) => {
      return item.currency === userCurrency.value;
    });
    return commonBalance?.amount_cents || 0;
  });
  const getUserCommonBalanceNormalize = computed(() => {
    return currencyView(
      getUserCommonBalance.value || 0,
      userCurrency.value,
      null,
      // @ts-expect-error -- TS2345: Argument of type 'string' is not assignable to parameter of type 'Currencies | undefined'.
      getSubunitsToUnitsByCode(userCurrency.value)
    );
  });
  const hasUserFatWallets = computed(() => {
    return userWallets.value.some(({ currency }) => {
      return !isCryptoCurrency.value(currency);
    });
  });
  const getUserTotalWagering = computed(() => {
    const giftStore = useGiftsStore();
    return giftStore.giftsAll.reduce((accum, gift) => {
      if (gift.currency === userCurrency.value && gift.stage === handleBets && gift.amount_wager_requirement_cents) {
        return accum + gift.amount_wager_requirement_cents;
      }
      return accum;
    }, 0);
  });
  const getUserWager = computed(() => {
    const giftStore = useGiftsStore();
    return giftStore.giftsAll.reduce((accum, gift) => {
      if (gift.currency === userCurrency.value && gift.stage === handleBets && gift.amount_wager_cents) {
        return accum + gift.amount_wager_cents;
      }
      return accum;
    }, 0);
  });
  const percentageWagering = computed(() => {
    if (!getUserTotalWagering.value) {
      return 0;
    }
    return Math.floor(getUserWager.value / getUserTotalWagering.value * PERCENTS);
  });
  const formatWagering = (value) => currencyView(
    value,
    userCurrency.value,
    null,
    // @ts-expect-error -- TS2345: Argument of type 'string' is not assignable to parameter of type 'Currencies | undefined'.
    getSubunitsToUnitsByCode(userCurrency.value)
  );
  const wageredNormalise = computed(() => formatWagering(getUserWager.value));
  const totalWageringNormalise = computed(() => formatWagering(getUserTotalWagering.value));
  const getCurrencies = computed(() => {
    return [
      ...!isCryptoDomain.value || hasUserFatWallets.value ? getCurrencyFiat.value : [],
      ...getCurrencyCrypto.value
    ];
  });
  function updateUserBalance({ data }) {
    const newBalanceArray = [...balance.value];
    const indexUpdateCurrencyBalance = newBalanceArray.findIndex(({ currency }) => currency === data.currency);
    newBalanceArray[indexUpdateCurrencyBalance] = data;
    balance.value = newBalanceArray;
  }
  function clearState() {
    balance.value = [];
  }
  function setUserBalance(data) {
    balance.value = data;
  }
  return {
    clearState,
    userCurrency,
    balance,
    userWallets,
    updateUserBalance,
    getUserCashoutBalance,
    getUserRealBalanceNormalise,
    getUserBonusBalance,
    getUserBonusBalanceNormalize,
    getUserCommonBalance,
    getUserCommonBalanceNormalize,
    hasUserFatWallets,
    getUserTotalWagering,
    getUserWager,
    percentageWagering,
    wageredNormalise,
    totalWageringNormalise,
    getCurrencies,
    setUserBalance
  };
});
export {
  useUserBalance
};
//# sourceMappingURL=userBalance.js.map
