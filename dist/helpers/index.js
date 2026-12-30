import { getBaseUrl, replaceBaseUrl } from "./BaseUrlHelper.js";
import { debounce } from "./DebounceHelper.js";
import { default as default2 } from "./PhoneHelpers/countryCodes.js";
import { getCountryByPhone, getPhoneCodeOfCountry } from "./PhoneHelpers/index.js";
import { filterByStatus } from "./PromoSorting.js";
import { throttle } from "./ThrottleHelper.js";
import { betSunCompletedInTour, containAchievIdInUserStatuses, isAchievement } from "./achievementHelpers.js";
import { isApiError } from "./apiErrors.js";
import { TYPE_ACTION_BUTTON, getActionsByStatus, getCssGradient, isSameHost, sortBanners } from "./bannerHelpers.js";
import { default as default3 } from "./bodyDisableScroll.js";
import { COUNT_SATOSHI_BY_CURRENCY, currencyView, parseFloatFromString, sanitizeNumber } from "./currencyHelper.js";
import { currencyOfCountry, isValidCurrency } from "./currencyOfCountry.js";
import "./dayjs.js";
import { getFirstErrorMessage } from "./documentsValidationsServerErrors.js";
import { default as default4 } from "./filterOnlyPositiveNumbers.js";
import { getErrorMessage } from "./formErrorMessageHelper.js";
import { dayMonthYear, formatDate, formatDateL, formatDateUS, getEventStatus, parseCmsDate, timeFromNow, timeFromNowUTC, timeUTC } from "./formatDate.js";
import { addScript, wait } from "./functionsHelper.js";
import { defaultCollection, filterGames, filterProviders, findGameBySeoTittleAndProducer, getGameTemplates, hasGameDemo, isGameAllowed, isLoaded, isProviderAllowed, matchGamesAlias, paramsUrlGamePage, processGame, processGameForNewAPI } from "./gameHelpers.js";
import { getGameCategoryImagePath, getGameImagePath } from "./gameImage.js";
import { useGetActiveClass } from "./getActiveClassNavMenu.js";
import { getAffiliate } from "./getAffiliate.js";
import { getDefaultLocaleByHostname } from "./getDefaultLocaleByHostname.js";
import { getDomainName } from "./getDomainName.js";
import { getGaUserId } from "./getGaUserId.js";
import { getTitleFromIdentifier } from "./getTitleFromIdentifier.js";
import { PostMessagesType, inIframe, sendPostMessageToParent } from "./iframeHelpers.js";
import { isElementInViewport, isElementInViewportHorizontally } from "./isElementInViewport.js";
import { isExistData } from "./isExistData.js";
import { default as default5 } from "./isSupportedBrowserPWA.js";
import { jackpotPrizePool, prepareJackpotsBanners } from "./jackpotsHelpers.js";
import { isLastByIndex } from "./lastItem.js";
import { getLocale } from "./localeInCookies.js";
import { DEPOSIT_WHEEL_GROUP_KEY, MART_WHEEL_GROUP_KEY, filterIssuedLootBoxes } from "./lootBoxes.js";
import { metaHrefLangsLink } from "./metaHrefLangsLink.js";
import { MIRRORS_AUTOLOGIN_ACCEPT_HEADER, MIRRORS_AUTOLOGIN_COOKIE_NAME, MIRRORS_AUTOLOGIN_DB_NAME, MIRRORS_AUTOLOGIN_HANDOVER_PATH, MIRRORS_AUTOLOGIN_RECOVERY_TOKEN_KEY, MIRRORS_AUTOLOGIN_REDEEM_PATH, MIRRORS_AUTOLOGIN_STORE_NAME, getCookieValue, getStoredMirrorsAutologinRecoveryToken, isValidMirrorsAutologinBackUrl, persistMirrorsAutologinRecoveryToken, setStoredMirrorsAutologinRecoveryToken } from "./mirrorsAutologin.js";
import { normalizeCmsHtml } from "./normalizeCmsHtml.js";
import { concatValues, getAllPaths } from "./objectsHelpers.js";
import { parseJson } from "./parseJson.js";
import { parseNoticeText } from "./parseNoticeText.js";
import { mobilePhoneAUWithDoubleCode, mobilePhoneAutoEditorForAU } from "./phoneNumberHelper.js";
import { getBrowserName, isAndroidUserAgent, isIOSUserAgent } from "./platformHelpers.js";
import { loadStartData, promiseAll, promiseMemoizer } from "./promiseHelpers.js";
import { promoFilterAndSettings, statusForTournament } from "./promoHelpers.js";
import { clearAllDepositePromocodeStorage, depositMinValueStorage, depositPromocodeShowedStorage, depositPromocodeStorage, giftPromocodeStorage } from "./promocodeStorageHelper.js";
import { findNextLevelData, getCurrentLevelData, isQuest, questSizeById, questSlugById } from "./questHelpers.js";
import { random } from "./random.js";
import { generateCaptcha } from "./recaptchaHelper.js";
import { redirectToLang } from "./redirectToLang.js";
import { getAIReferrer, getDocumentReferrer, getReferrerHostname } from "./referrerHelper.js";
import { useContentParser } from "./replaceContentVariables.js";
import { replaceCurrentYearPlaceholder, default as default6 } from "./replaceStringHelper.js";
import { isServer } from "./ssrHelpers.js";
import { filterStaticPages, normalizeUrl, prepareMapStaticPages, resolveUrlFromRoute } from "./staticPages.js";
import { nicknameReplace } from "./textFilters.js";
import { sanitizeUserTourStatuses } from "./tournaments.js";
import { getUrlSearchParams } from "./urlHelpers.js";
import { useCurrencyConfig } from "./useCurrencyConfig.js";
import { UsePing } from "./usePinger.js";
import { getUserAgentPlatform } from "./userAgentPlatform.js";
import { default as default7 } from "./vipStatusHelper.js";
import { getResponseConfig, localeHostname } from "./workbox.js";
import { default as default8 } from "dayjs";
export {
  COUNT_SATOSHI_BY_CURRENCY,
  DEPOSIT_WHEEL_GROUP_KEY,
  MART_WHEEL_GROUP_KEY,
  MIRRORS_AUTOLOGIN_ACCEPT_HEADER,
  MIRRORS_AUTOLOGIN_COOKIE_NAME,
  MIRRORS_AUTOLOGIN_DB_NAME,
  MIRRORS_AUTOLOGIN_HANDOVER_PATH,
  MIRRORS_AUTOLOGIN_RECOVERY_TOKEN_KEY,
  MIRRORS_AUTOLOGIN_REDEEM_PATH,
  MIRRORS_AUTOLOGIN_STORE_NAME,
  PostMessagesType,
  TYPE_ACTION_BUTTON,
  UsePing,
  addScript,
  betSunCompletedInTour,
  default3 as bodyDisableScroll,
  clearAllDepositePromocodeStorage,
  concatValues,
  containAchievIdInUserStatuses,
  default2 as countryCodes,
  currencyOfCountry,
  currencyView,
  dayMonthYear,
  default8 as dayjs,
  debounce,
  defaultCollection,
  depositMinValueStorage,
  depositPromocodeShowedStorage,
  depositPromocodeStorage,
  filterByStatus,
  filterGames,
  filterIssuedLootBoxes,
  default4 as filterOnlyPositiveNumbers,
  filterProviders,
  filterStaticPages,
  findGameBySeoTittleAndProducer,
  findNextLevelData,
  formatDate,
  formatDateL,
  formatDateUS,
  generateCaptcha,
  getAIReferrer,
  getActionsByStatus,
  getAffiliate,
  getAllPaths,
  getBaseUrl,
  getBrowserName,
  getCookieValue,
  getCountryByPhone,
  getCssGradient,
  getCurrentLevelData,
  getDefaultLocaleByHostname,
  getDocumentReferrer,
  getDomainName,
  getErrorMessage,
  getEventStatus,
  getFirstErrorMessage,
  getGaUserId,
  getGameCategoryImagePath,
  getGameImagePath,
  getGameTemplates,
  getLocale,
  getPhoneCodeOfCountry,
  getReferrerHostname,
  getResponseConfig,
  getStoredMirrorsAutologinRecoveryToken,
  getTitleFromIdentifier,
  getUrlSearchParams,
  getUserAgentPlatform,
  giftPromocodeStorage,
  hasGameDemo,
  inIframe,
  isAchievement,
  isAndroidUserAgent,
  isApiError,
  isElementInViewport,
  isElementInViewportHorizontally,
  isExistData,
  isGameAllowed,
  isIOSUserAgent,
  isLastByIndex,
  isLoaded,
  isProviderAllowed,
  isQuest,
  isSameHost,
  isServer,
  default5 as isSupportedBrowserPWA,
  isValidCurrency,
  isValidMirrorsAutologinBackUrl,
  jackpotPrizePool,
  loadStartData,
  localeHostname,
  matchGamesAlias,
  metaHrefLangsLink,
  mobilePhoneAUWithDoubleCode,
  mobilePhoneAutoEditorForAU,
  nicknameReplace,
  normalizeCmsHtml,
  normalizeUrl,
  paramsUrlGamePage,
  parseCmsDate,
  parseFloatFromString,
  parseJson,
  parseNoticeText,
  persistMirrorsAutologinRecoveryToken,
  prepareJackpotsBanners,
  prepareMapStaticPages,
  processGame,
  processGameForNewAPI,
  promiseAll,
  promiseMemoizer,
  promoFilterAndSettings,
  questSizeById,
  questSlugById,
  random,
  redirectToLang,
  replaceBaseUrl,
  replaceCurrentYearPlaceholder,
  default6 as replaceStringHelper,
  resolveUrlFromRoute,
  sanitizeNumber,
  sanitizeUserTourStatuses,
  sendPostMessageToParent,
  setStoredMirrorsAutologinRecoveryToken,
  sortBanners,
  statusForTournament,
  throttle,
  timeFromNow,
  timeFromNowUTC,
  timeUTC,
  useContentParser,
  useCurrencyConfig,
  useGetActiveClass,
  default7 as vipStatusHelper,
  wait
};
//# sourceMappingURL=index.js.map
