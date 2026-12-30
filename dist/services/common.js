import { storeToRefs } from "pinia";
import { isExistData } from "../helpers/isExistData.js";
import { isServer } from "../helpers/ssrHelpers.js";
import { getUrlSearchParams } from "../helpers/urlHelpers.js";
import { useCommon } from "../store/common.js";
import { usePWA } from "../store/pwa.js";
import { useUserInfo } from "../store/user/userInfo.js";
import { fetchCurrentIPReq, sendPWAEventReq } from "./api/requests/common.js";
import { loadStagByReferNameReq } from "./api/requests/configs.js";
import { loadCountriesReq, loadCryptoExchangeRatesReq, loadCurrenciesReq, loadProjectInfoReq } from "./api/requests/info.js";
async function loadCurrentIP() {
  const commonStore = useCommon();
  const data = await fetchCurrentIPReq();
  if (data) {
    commonStore.setCurrentIpInfo(data);
  }
}
function checkIsNativePWA() {
  const urlParams = getUrlSearchParams();
  return urlParams?.get("pwaType") === "native";
}
async function subscribeToStandaloneMQL() {
  if (!isServer) {
    const pwaStore = usePWA();
    let hasBeenSent = false;
    pwaStore.setIsPWA();
    if (pwaStore.isPWA) {
      await sendPWAEvent("open");
      hasBeenSent = true;
    }
    const standaloneMediaQuery = window.matchMedia("(display-mode: standalone)");
    standaloneMediaQuery.addEventListener("change", async (event) => {
      pwaStore.setIsPWA(event.matches);
      if (event.matches && !hasBeenSent) {
        await sendPWAEvent("open");
        hasBeenSent = true;
      }
    });
  }
}
async function sendPWAEvent(event) {
  const userStore = useUserInfo();
  const isNativePWA = checkIsNativePWA();
  if (userStore.getIsLogged && isNativePWA) {
    await sendPWAEventReq(event);
  }
}
async function loadStagByReferName() {
  const commonStore = useCommon();
  const { stagsByReferName } = storeToRefs(commonStore);
  if (stagsByReferName.value) {
    return stagsByReferName.value;
  }
  const data = await loadStagByReferNameReq();
  if (data) {
    commonStore.setStagByReferName(data);
  }
  return data;
}
async function loadCountries({ reload } = { reload: false }) {
  const commonStore = useCommon();
  const { countries } = storeToRefs(commonStore);
  if (!reload && isExistData(countries.value)) {
    return countries.value;
  }
  const data = await loadCountriesReq();
  if (data) {
    commonStore.setCountries(data);
  }
}
async function loadCurrencies() {
  const commonStore = useCommon();
  const { currencies, enableCurrencies } = storeToRefs(commonStore);
  if (isExistData(currencies.value)) {
    return;
  }
  const data = await loadCurrenciesReq();
  if (data) {
    const enabledCurrencies = data.filter(({ code }) => enableCurrencies.value.includes(code));
    commonStore.setCurrencies(enabledCurrencies);
  }
}
async function loadProjectInfo() {
  const commonStore = useCommon();
  const { infoProject } = storeToRefs(commonStore);
  if (isExistData(infoProject.value)) {
    return;
  }
  const data = await loadProjectInfoReq();
  if (data) {
    commonStore.setProjectInfo(data);
  }
}
async function loadCryptoExchangeRates() {
  const commonStore = useCommon();
  const { cryptoExchangeRates } = storeToRefs(commonStore);
  if (isExistData(cryptoExchangeRates.value)) {
    return;
  }
  const data = await loadCryptoExchangeRatesReq();
  if (data) {
    commonStore.setCryptoExchangeRates(data);
  }
}
export {
  checkIsNativePWA,
  loadCountries,
  loadCryptoExchangeRates,
  loadCurrencies,
  loadCurrentIP,
  loadProjectInfo,
  loadStagByReferName,
  sendPWAEvent,
  subscribeToStandaloneMQL
};
//# sourceMappingURL=common.js.map
