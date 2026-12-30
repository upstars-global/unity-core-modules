import { defineStore, storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { getUnityConfig } from "../core/registry.js";
import { isValidCurrency } from "../helpers/currencyOfCountry.js";
import { getUserAgentPlatform } from "../helpers/userAgentPlatform.js";
import { useMultilangStore } from "./multilang.js";
const useCommon = defineStore("common", () => {
  const appConfig = getUnityConfig("app");
  const platform = ref();
  const defaultCurrency = ref(appConfig.currencyDefault);
  const currentIpInfo = ref();
  const currencies = ref([]);
  const enableCurrencies = ref(appConfig.enableCurrencies);
  const playerFieldsInfo = ref();
  const excludedPromoStags = ref([]);
  const currencyConfig = ref(null);
  const limitsDepositConfig = ref(null);
  const widgetsConfig = ref([]);
  const mainWidgetConfig = ref(null);
  const stagsByReferName = ref();
  const countries = ref([]);
  const infoProject = ref();
  const cryptoExchangeRates = ref();
  if (typeof window !== "undefined") {
    getUserAgentPlatform().then((platformData) => {
      platform.value = platformData;
    });
  }
  const isMobile = computed(() => {
    return platform.value && platform.value.isMobile;
  });
  function setPlayerFieldsInfo(data) {
    playerFieldsInfo.value = data;
  }
  function setExcludedPromoStags(data) {
    excludedPromoStags.value = data;
  }
  function hasFieldsInContext(context, field) {
    return playerFieldsInfo.value?.contexts[context]?.includes(field);
  }
  function getFieldsType(context, field) {
    return playerFieldsInfo.value?.fields?.find((fieldItem) => fieldItem.field === field);
  }
  function setStagByReferName(data) {
    stagsByReferName.value = data;
  }
  function setCountries(data) {
    countries.value = data;
  }
  const getCountries = computed(() => {
    const { getUserGeo } = storeToRefs(useMultilangStore());
    const countriesPrepared = [...countries.value];
    if (getUserGeo && countriesPrepared.length > 0) {
      countriesPrepared.unshift(countriesPrepared.splice(countriesPrepared.findIndex(({ code }) => {
        return code === getUserGeo.value;
      }), 1)[0]);
      return countriesPrepared;
    }
    return countriesPrepared;
  });
  const getDefaultCurrency = computed(() => {
    const ipCurrency = currentIpInfo.value?.default_currency;
    return isValidCurrency(ipCurrency) ? ipCurrency : defaultCurrency.value;
  });
  function setCurrentIpInfo(currency) {
    currentIpInfo.value = currency;
  }
  function setDefaultOptions(defaultOptions) {
    defaultCurrency.value = defaultOptions.defaultCurrency;
    enableCurrencies.value = [...defaultOptions.enableCurrencies];
  }
  function setCurrencies(data) {
    currencies.value = data;
  }
  const getAllCurrencies = computed(() => {
    return currencies.value;
  });
  const isCryptoCurrency = (currency) => {
    return Boolean(currencies.value.length) && !currencies.value.find(({ code }) => code === currency)?.fiat;
  };
  const getCurrencyFiat = computed(() => {
    return currencies.value.filter(({ fiat }) => fiat).map(({ code }) => code);
  });
  const getCurrencyCrypto = computed(() => {
    return currencies.value.filter(({ fiat }) => !fiat).map(({ code }) => code);
  });
  function setCryptoExchangeRates(data) {
    cryptoExchangeRates.value = data;
  }
  function setCurrencyConfig(data) {
    currencyConfig.value = data;
  }
  function setLimitsDepositConfig(data) {
    limitsDepositConfig.value = data;
  }
  function setMainWidgetConfig(data) {
    widgetsConfig.value = data;
  }
  function setMainWidgetFullConfig(data) {
    mainWidgetConfig.value = data;
  }
  function setProjectInfo(data) {
    infoProject.value = data;
  }
  return {
    isMobile,
    setDefaultOptions,
    playerFieldsInfo,
    setPlayerFieldsInfo,
    hasFieldsInContext,
    getFieldsType,
    stagsByReferName,
    setStagByReferName,
    currentIpInfo,
    countries,
    setCountries,
    getCountries,
    setCurrentIpInfo,
    currencies,
    setCurrencies,
    enableCurrencies,
    getAllCurrencies,
    isCryptoCurrency,
    getCurrencyFiat,
    getCurrencyCrypto,
    getDefaultCurrency,
    setProjectInfo,
    infoProject,
    cryptoExchangeRates,
    setCryptoExchangeRates,
    excludedPromoStags,
    setExcludedPromoStags,
    currencyConfig,
    setCurrencyConfig,
    limitsDepositConfig,
    setLimitsDepositConfig,
    widgetsConfig,
    setMainWidgetConfig,
    mainWidgetConfig,
    setMainWidgetFullConfig
  };
});
export {
  useCommon
};
//# sourceMappingURL=common.js.map
