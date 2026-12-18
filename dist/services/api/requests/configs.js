import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
const loadConfig = async (endpoint, logError, params) => {
  try {
    const { data } = await (params ? http().post(endpoint, params) : http().get(endpoint));
    return data;
  } catch (err) {
    log.error(logError, err);
    return void 0;
  }
};
const loadStagByReferNameReq = () => loadConfig(
  `${FE_API_PREFIX}/config/stag-by-referrer-name`,
  "LOAD_STAG_BY_REFER_NAME_CONFIG"
);
const loadSurveyConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/survey-config`,
  "LOAD_SURVEY_CONFIG_ERROR"
);
const loadReferralProgramConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/referral-program-config`,
  "LOAD_REFERRAL_PROGRAM_CONFIG_ERROR"
);
const loadBettingConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/betting-config`,
  "LOAD_BETTING_CONFIG_ERROR"
);
const loadVipAdventuresConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/vip-adventures`,
  "LOAD_VIP_ADVENTURES_CONFIG_ERROR"
);
const loadDisabledBonusesConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/disabled-bonuses`,
  "LOAD_DISABLED_BONUSES_CONFIG_ERROR"
);
const loadModifyGiftsConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/modify-gifts-config`,
  "LOAD_MODIFY_GIFTS_CONFIG_ERROR"
);
const loadManagersConfigReq = (userGroups) => loadConfig(
  `${FE_API_PREFIX}/config/managers`,
  "LOAD_MANAGERS_CONFIG_ERROR",
  { userGroups }
);
const loadExcludedPromoStagsReq = () => loadConfig(
  `${FE_API_PREFIX}/config/excluded-promo-stags`,
  "LOAD_EXCLUDED_PROMO_STAGS_CONFIG_ERROR"
);
const loadCurrencyConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/currency-config`,
  "LOAD_CURRENCY_CONFIG_ERROR"
);
const loadFooterPaymentsConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/footer-payments-config`,
  "LOAD_FOOTER_PAYMENTS_CONFIG_ERROR"
);
const loadAdditionalDepositGiftsConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/additional-gifts`,
  "LOAD_ADDITIONAL_DEPOSIT_GIFTS_CONFIG_ERROR"
);
const loadMainWidgetConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/main-widget-config`,
  "LOAD_MAIN_WIDGET_CONFIG_ERROR"
);
const loadVipProgramConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/vip-program-config`,
  "LOAD_VIP_PROGRAM_REWARDS_CONFIG_ERROR"
);
const loadDisabledProvidersConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/providers-config`,
  "LOAD_PROVIDERS_CONFIG_ERROR"
);
const loadEnabledGamesConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/enable-games-config`,
  "LOAD_ENABLED_GAMES_CONFIG_ERROR"
);
const loadCashboxPresetsReq = () => loadConfig(
  `${FE_API_PREFIX}/config/cashbox-presets`,
  "LOAD_CASHBOX_PRESETS_ERROR"
);
const loadManageWithdrawConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/manage-withdraw-config`,
  "LOAD_MANAGE_WITHDRAW_CONFIG_ERROR_REQ"
);
const loadDailyBonusConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/daily-bonus-config`,
  "LOAD_DAILY_BONUS_CONFIG_ERROR"
);
const loadLimitsDepositConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/limits-config`,
  "LOAD_LIMITS_DEPOSIT_CONFIG_ERROR"
);
const loadWelcomeOfferConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/welcome-offer-config`,
  "LOAD_WELCOME_OFFER_CONFIG_ERROR"
);
const loadGamesAliasesConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/games-aliases-config`,
  "LOAD_GAMES_ALIASES_CONFIG_ERROR"
);
const loadGamesSearchMetaTagsConfigReq = () => loadConfig(
  `${FE_API_PREFIX}/config/search-meta-tags`,
  "LOAD_GAMES_SEARCH_META_TAGS_ERROR"
);
export {
  loadAdditionalDepositGiftsConfigReq,
  loadBettingConfigReq,
  loadCashboxPresetsReq,
  loadCurrencyConfigReq,
  loadDailyBonusConfigReq,
  loadDisabledBonusesConfigReq,
  loadDisabledProvidersConfigReq,
  loadEnabledGamesConfigReq,
  loadExcludedPromoStagsReq,
  loadFooterPaymentsConfigReq,
  loadGamesAliasesConfigReq,
  loadGamesSearchMetaTagsConfigReq,
  loadLimitsDepositConfigReq,
  loadMainWidgetConfigReq,
  loadManageWithdrawConfigReq,
  loadManagersConfigReq,
  loadModifyGiftsConfigReq,
  loadReferralProgramConfigReq,
  loadStagByReferNameReq,
  loadSurveyConfigReq,
  loadVipAdventuresConfigReq,
  loadVipProgramConfigReq,
  loadWelcomeOfferConfigReq
};
//# sourceMappingURL=configs.js.map
