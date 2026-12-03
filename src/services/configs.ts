import { isExistData } from "../helpers/isExistData";
import type { MainWidgetItem } from "../models/mainWidget";
import { useCommon } from "../store/common";
import { useConfigStore } from "../store/configStore";
import {
    loadBettingConfigReq,
    loadCurrencyConfigReq,
    loadExcludedPromoStagsReq, loadGamesSearchMetaTagsConfigReq,
    loadLimitsDepositConfigReq,
    loadMainWidgetConfigReq,     loadReferralProgramConfigReq,
loadVipProgramConfigReq,
    loadWelcomeOfferConfigReq,
} from "./api/requests/configs";

export async function loadExcludedPromoStags() {
    const commonStore = useCommon();

    if (commonStore.excludedPromoStags.length) {
        return commonStore.excludedPromoStags;
    }

    const data = await loadExcludedPromoStagsReq();

    if (data) {
        commonStore.setExcludedPromoStags(data);
    }
}

export async function loadCurrencyConfig() {
    const commonStore = useCommon();

    if (isExistData(commonStore.currencyConfig)) {
        return commonStore.currencyConfig;
    }

    const data = await loadCurrencyConfigReq();

    if (data) {
        commonStore.setCurrencyConfig(data);
    }
}

export async function loadLimitsDepositConfig() {
    const commonStore = useCommon();

    if (isExistData(commonStore.limitsDepositConfig)) {
        return commonStore.limitsDepositConfig;
    }

    const data = await loadLimitsDepositConfigReq();

    if (data) {
        commonStore.setLimitsDepositConfig(data);
    }
}

export async function loadMainWidgetConfig() {
    const commonStore = useCommon();

    if (isExistData(commonStore.widgetsConfig)) {
        return commonStore.widgetsConfig;
    }

    const response = await loadMainWidgetConfigReq();

    if (response?.widgets) {
        commonStore.setMainWidgetConfig(response.widgets as MainWidgetItem[]);
        commonStore.setMainWidgetFullConfig({ ...response, widgets: response.widgets });
    }
}

export async function loadBettingConfig() {
    const configStore = useConfigStore();

    if (isExistData(configStore.bettingConfig)) {
        return configStore.bettingConfig;
    }

    const config = await loadBettingConfigReq();

    if (config) {
        configStore.setBettingConfig(config);
    }
}

export async function loadVipProgramConfig() {
    const configStore = useConfigStore();

    if (isExistData(configStore.vipProgramConfig)) {
        return configStore.vipProgramConfig;
    }

    const config = await loadVipProgramConfigReq();
    if (config) {
        configStore.setVipProgramConfig(config);
    }
}

export async function loadWelcomeOfferConfig() {
    const configStore = useConfigStore();

    if (isExistData(configStore.welcomeOfferConfig)) {
        return;
    }

    const config = await loadWelcomeOfferConfigReq();

    if (config) {
        configStore.setWelcomeOfferConfig(config);
    }
}

export async function loadSearchMetaTagsConfig() {
    const configStore = useConfigStore();

    if (isExistData(configStore.searchMetaTagsConfig)) {
        return;
    }

    const config = await loadGamesSearchMetaTagsConfigReq();

    if (config) {
        configStore.setSearchMetaTagsConfig(config);
    }
}

export async function loadReferralProgramConfig() {
    const configStore = useConfigStore();

    if (isExistData(configStore.referralProgramConfig)) {
        return configStore.referralProgramConfig;
    }

    const config = await loadReferralProgramConfigReq();

    if (config) {
        configStore.setReferralProgramConfig(config);
    }
}
