import { isExistData } from "../helpers/isExistData.js";
import { useCommon } from "../store/common.js";
import { useConfigStore } from "../store/configStore.js";
import { loadBettingConfigReq, loadCurrencyConfigReq, loadExcludedPromoStagsReq, loadLimitsDepositConfigReq, loadMainWidgetConfigReq, loadReferralProgramConfigReq, loadGamesSearchMetaTagsConfigReq, loadVipProgramConfigReq, loadWelcomeOfferConfigReq } from "./api/requests/configs.js";
async function loadExcludedPromoStags() {
  const commonStore = useCommon();
  if (commonStore.excludedPromoStags.length) {
    return commonStore.excludedPromoStags;
  }
  const data = await loadExcludedPromoStagsReq();
  if (data) {
    commonStore.setExcludedPromoStags(data);
  }
}
async function loadCurrencyConfig() {
  const commonStore = useCommon();
  if (isExistData(commonStore.currencyConfig)) {
    return commonStore.currencyConfig;
  }
  const data = await loadCurrencyConfigReq();
  if (data) {
    commonStore.setCurrencyConfig(data);
  }
}
async function loadLimitsDepositConfig() {
  const commonStore = useCommon();
  if (isExistData(commonStore.limitsDepositConfig)) {
    return commonStore.limitsDepositConfig;
  }
  const data = await loadLimitsDepositConfigReq();
  if (data) {
    commonStore.setLimitsDepositConfig(data);
  }
}
async function loadMainWidgetConfig() {
  const commonStore = useCommon();
  if (isExistData(commonStore.widgetsConfig)) {
    return commonStore.widgetsConfig;
  }
  const response = await loadMainWidgetConfigReq();
  if (response?.widgets) {
    commonStore.setMainWidgetConfig(response.widgets);
    commonStore.setMainWidgetFullConfig({ ...response, widgets: response.widgets });
  }
}
async function loadBettingConfig() {
  const configStore = useConfigStore();
  if (isExistData(configStore.bettingConfig)) {
    return configStore.bettingConfig;
  }
  const config = await loadBettingConfigReq();
  if (config) {
    configStore.setBettingConfig(config);
  }
}
async function loadVipProgramConfig() {
  const configStore = useConfigStore();
  if (isExistData(configStore.vipProgramConfig)) {
    return configStore.vipProgramConfig;
  }
  const config = await loadVipProgramConfigReq();
  if (config) {
    configStore.setVipProgramConfig(config);
  }
}
async function loadWelcomeOfferConfig() {
  const configStore = useConfigStore();
  if (isExistData(configStore.welcomeOfferConfig)) {
    return;
  }
  const config = await loadWelcomeOfferConfigReq();
  if (config) {
    configStore.setWelcomeOfferConfig(config);
  }
}
async function loadSearchMetaTagsConfig() {
  const configStore = useConfigStore();
  if (isExistData(configStore.searchMetaTagsConfig)) {
    return;
  }
  const config = await loadGamesSearchMetaTagsConfigReq();
  if (config) {
    configStore.setSearchMetaTagsConfig(config);
  }
}
async function loadReferralProgramConfig() {
  const configStore = useConfigStore();
  if (isExistData(configStore.referralProgramConfig)) {
    return configStore.referralProgramConfig;
  }
  const config = await loadReferralProgramConfigReq();
  if (config) {
    configStore.setReferralProgramConfig(config);
  }
}
export {
  loadBettingConfig,
  loadCurrencyConfig,
  loadExcludedPromoStags,
  loadLimitsDepositConfig,
  loadMainWidgetConfig,
  loadReferralProgramConfig,
  loadSearchMetaTagsConfig,
  loadVipProgramConfig,
  loadWelcomeOfferConfig
};
//# sourceMappingURL=configs.js.map
