import { FE_API_PREFIX } from "../../../consts/apiConfig";
import { log } from "../../../controllers/Logger";
import { type CurrencyData } from "../../../models/cashbox";
import {IGameSearchMetaTagsConfig, type IStagByReferName, type ISurveyConfig} from "../../../models/configs";
import { type IBettingConfig, type IGamesAliasesConfig, type IReferralProgramConfig } from "../../../models/configs";
import { type IEnabledGames } from "../../../models/game";
import { type LimitsDepositConfigData } from "../../../models/limitsDepositConfig";
import { type IMainWidgetConfig } from "../../../models/mainWidget";
import { type IProvidersList } from "../../../models/providers";
import { type UserGroup } from "../../../models/user";
import { type IVipManager } from "../../../models/vipManagers";
import { type ICashboxPresets, IManageWithdrawConfig } from "../DTO/cashbox";
import { type IWelcomeOfferConfigDTO } from "../DTO/configsDTO";
import { IDailyGiftConfig, type IGiftModifyConfig } from "../DTO/gifts";
import { type IVipProgramConfigDTO } from "../DTO/levels";
import { type IVipAdventuresConfig } from "../DTO/vipAdventuresDTO";
import { http } from "../http";

const loadConfig = async <T>(endpoint: string, logError: string, params?: unknown): Promise<T | undefined> => {
    try {
        const { data } = await (params ? http().post<T>(endpoint, params) : http().get<T>(endpoint));

        return data;
    } catch (err) {
        log.error(logError, err);
        return undefined;
    }
};

const loadStagByReferNameReq = () => loadConfig<IStagByReferName>(
    `${ FE_API_PREFIX }/config/stag-by-referrer-name`,
    "LOAD_STAG_BY_REFER_NAME_CONFIG",
);
const loadSurveyConfigReq = () => loadConfig<ISurveyConfig>(
    `${ FE_API_PREFIX }/config/survey-config`,
    "LOAD_SURVEY_CONFIG_ERROR");
const loadReferralProgramConfigReq = () => loadConfig<IReferralProgramConfig>(
    `${ FE_API_PREFIX }/config/referral-program-config`,
    "LOAD_REFERRAL_PROGRAM_CONFIG_ERROR",
);
const loadBettingConfigReq = () => loadConfig<IBettingConfig>(
    `${ FE_API_PREFIX }/config/betting-config`,
    "LOAD_BETTING_CONFIG_ERROR",
);
const loadVipAdventuresConfigReq = () => loadConfig<IVipAdventuresConfig>(
    `${ FE_API_PREFIX }/config/vip-adventures`,
    "LOAD_VIP_ADVENTURES_CONFIG_ERROR",
);
const loadDisabledBonusesConfigReq = () => loadConfig<{ group_keys: string[] }>(
    `${ FE_API_PREFIX }/config/disabled-bonuses`,
    "LOAD_DISABLED_BONUSES_CONFIG_ERROR",
);
const loadModifyGiftsConfigReq = () => loadConfig<IGiftModifyConfig[]>(
    `${ FE_API_PREFIX }/config/modify-gifts-config`,
    "LOAD_MODIFY_GIFTS_CONFIG_ERROR",
);
const loadManagersConfigReq = (userGroups: UserGroup[]) => loadConfig<IVipManager>(
    `${ FE_API_PREFIX }/config/managers`,
    "LOAD_MANAGERS_CONFIG_ERROR", { userGroups },
);
const loadExcludedPromoStagsReq = () => loadConfig<string[]>(
    `${ FE_API_PREFIX }/config/excluded-promo-stags`,
    "LOAD_EXCLUDED_PROMO_STAGS_CONFIG_ERROR",
);
const loadCurrencyConfigReq = () => loadConfig<CurrencyData>(
    `${ FE_API_PREFIX }/config/currency-config`,
    "LOAD_CURRENCY_CONFIG_ERROR",
);
const loadFooterPaymentsConfigReq = () => loadConfig<string[]>(
    `${ FE_API_PREFIX }/config/footer-payments-config`,
    "LOAD_FOOTER_PAYMENTS_CONFIG_ERROR",
);
const loadAdditionalDepositGiftsConfigReq = () => loadConfig(
    `${ FE_API_PREFIX }/config/additional-gifts`,
    "LOAD_ADDITIONAL_DEPOSIT_GIFTS_CONFIG_ERROR",
);
const loadMainWidgetConfigReq = () => loadConfig<Partial<IMainWidgetConfig>>(
    `${ FE_API_PREFIX }/config/main-widget-config`,
    "LOAD_MAIN_WIDGET_CONFIG_ERROR",
);
const loadVipProgramConfigReq = () => loadConfig<IVipProgramConfigDTO>(
    `${ FE_API_PREFIX }/config/vip-program-config`,
    "LOAD_VIP_PROGRAM_REWARDS_CONFIG_ERROR",
);
const loadDisabledProvidersConfigReq = () => loadConfig<IProvidersList>(
    `${ FE_API_PREFIX }/config/providers-config`,
    "LOAD_PROVIDERS_CONFIG_ERROR",
);
const loadEnabledGamesConfigReq = () => loadConfig<IEnabledGames>(
    `${ FE_API_PREFIX }/config/enable-games-config`,
    "LOAD_ENABLED_GAMES_CONFIG_ERROR",
);
const loadCashboxPresetsReq = () => loadConfig<ICashboxPresets[]>(
    `${ FE_API_PREFIX }/config/cashbox-presets`,
    "LOAD_CASHBOX_PRESETS_ERROR",
);
const loadManageWithdrawConfigReq = () => loadConfig<IManageWithdrawConfig>(
    `${ FE_API_PREFIX }/config/manage-withdraw-config`,
    "LOAD_MANAGE_WITHDRAW_CONFIG_ERROR_REQ",
);
const loadDailyBonusConfigReq = () => loadConfig<Record<string, IDailyGiftConfig>>(
    `${ FE_API_PREFIX }/config/daily-bonus-config`,
    "LOAD_DAILY_BONUS_CONFIG_ERROR",
);
const loadLimitsDepositConfigReq = () => loadConfig<LimitsDepositConfigData>(
    `${ FE_API_PREFIX }/config/limits-config`,
    "LOAD_LIMITS_DEPOSIT_CONFIG_ERROR",
);
const loadWelcomeOfferConfigReq = () => loadConfig<IWelcomeOfferConfigDTO>(
    `${ FE_API_PREFIX }/config/welcome-offer-config`,
    "LOAD_WELCOME_OFFER_CONFIG_ERROR",
);
const loadGamesAliasesConfigReq = () => loadConfig<IGamesAliasesConfig>(
    `${ FE_API_PREFIX }/config/games-aliases-config`,
    "LOAD_GAMES_ALIASES_CONFIG_ERROR",
);

const loadGamesSearchMetaTagsConfigReq = () => loadConfig<IGameSearchMetaTagsConfig>(
    `${ FE_API_PREFIX }/config/search-meta-tags`,
    "LOAD_GAMES_SEARCH_META_TAGS_ERROR",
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
    loadManagersConfigReq,
    loadManageWithdrawConfigReq,
    loadModifyGiftsConfigReq,
    loadReferralProgramConfigReq,
    loadStagByReferNameReq,
    loadSurveyConfigReq,
    loadVipAdventuresConfigReq,
    loadVipProgramConfigReq,
    loadWelcomeOfferConfigReq};
