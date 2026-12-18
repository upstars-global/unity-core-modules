import { defineStore, storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { getUnityConfig } from "../../core/registry.js";
import { CompPointsTypes, CompPointRatesTypes } from "../../models/enums/compPoints.js";
import { Currencies } from "../../models/enums/currencies.js";
import { useCMS } from "../CMS.js";
import { useUserInfo } from "../user/userInfo.js";
import { useStatusCompPointsStore } from "./statusCompPointsStore.js";
function checkHasAvailableCards(list, isLogged, balance, currency) {
  if (!isLogged || !balance || !list) {
    return false;
  }
  return list.some((card) => {
    let points = card.rate?.points;
    if (card.type === CompPointRatesTypes.MONEY) {
      points = card.rates.find((item) => item.currency === currency)?.points || card.rates.find((item) => item.currency === Currencies.EUR)?.points;
    }
    return points !== void 0 && balance >= points;
  });
}
const useRedeemableCompPointsStore = defineStore("redeemableCompPointsStore", () => {
  const rates = ref({});
  const { getIsLogged, getUserCurrency } = storeToRefs(useUserInfo());
  const { currentStaticPage } = storeToRefs(useCMS());
  const { getChargeableBalance } = storeToRefs(useStatusCompPointsStore());
  const getTabsAvailable = computed(() => {
    const types = Object.keys(CompPointsTypes);
    return types.reduce((obj, key) => {
      obj[key] = checkHasAvailableCards(
        getRates.value?.[key],
        getIsLogged.value,
        getChargeableBalance.value,
        getUserCurrency.value
      );
      return obj;
    }, {});
  });
  const getPageContent = computed(() => {
    return currentStaticPage.value?.meta.json || currentStaticPage.value?.slug === getUnityConfig("compPoints").coinShopPageSlug ? currentStaticPage.value?.meta.json : {};
  });
  const getViewImages = computed(() => {
    return getPageContent.value?.viewImages || {};
  });
  const getPromos = computed(() => {
    return getPageContent.value?.promo || null;
  });
  const getGameTitles = computed(() => {
    return getPageContent.value?.gamesTitles || {};
  });
  const getMaxWin = computed(() => {
    if (!getPageContent.value) {
      return "";
    }
    const maxWin = getPageContent.value?.maxWin;
    const maxWinByUserCurrency = maxWin[getUserCurrency.value];
    const data = {
      // @ts-expect-error -- TS18049: 'currentStaticPage.value' is possibly 'null' or 'undefined'.; TS18048: 'currentStaticPage.value.meta.json' is possibly 'undefined'.; TS2339: Property 'maxWin' does not exist on type 'string'.
      maxMin: maxWinByUserCurrency || currentStaticPage.value.meta.json.maxWin[Currencies.EUR],
      currency: maxWinByUserCurrency ? getUserCurrency.value : Currencies.EUR
    };
    return `${data.maxMin} ${data.currency}`;
  });
  const getFreeSpinsWager = computed(() => {
    return getPageContent.value?.freeSpinsWager || {};
  });
  const getSpinRate = computed(() => {
    return getPageContent.value?.spinRate || {};
  });
  const getMockCards = computed(() => {
    return getPageContent.value?.cards || null;
  });
  const getRates = computed(() => getIsLogged.value ? rates.value : getMockCards.value);
  function setRates(ratesData) {
    rates.value = ratesData;
  }
  return {
    rates,
    getRates,
    setRates,
    getTabsAvailable,
    getViewImages,
    getPromos,
    getGameTitles,
    getMaxWin,
    getFreeSpinsWager,
    getSpinRate,
    getMockCards
  };
});
export {
  checkHasAvailableCards,
  useRedeemableCompPointsStore
};
//# sourceMappingURL=redeemableCompPointsStore.js.map
