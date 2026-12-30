import { createUnityCore } from "./core/createUnityCore.js";
import { getUnityAdapter, getUnityConfig, isUnityCoreInitialized, setUnityAdapters, setUnityConfig } from "./core/registry.js";
import { BrowserList } from "./consts/BrowserList.js";
import { TOURNAMENT_IDS_FOR_ACHIEV, TOUR_ID_ACHIEV_SPIN_COUNT } from "./consts/achievements.js";
import { FE_API_PREFIX } from "./consts/apiConfig.js";
import { BANNER_CATEGORY_131811_SHOW, BANNER_CATEGORY_131811__HIDE, BANNER_CATEGORY_JACKPOTS, BANNER_CATEGORY_TERMS_CONDITIONS } from "./consts/banners.js";
import { PAYMENT_HIDE_SOFORT } from "./consts/cashbox.js";
import { enableCategoriesPage } from "./consts/cms.js";
import { STATUSES_GIFT_ISSUED, STATUSES_LOST_GIFT, TYPE_GIFT_BONUS, TYPE_GIFT_DEPOSIT, TYPE_GIFT_FS, TYPE_GIFT_REGISTRATION } from "./consts/gifts.js";
import { LIMIT_TYPE_COOLING_OFF, LIMIT_TYPE_DEPOSIT } from "./consts/limits.js";
import { DEFAULT_QUEST_SIZE } from "./consts/quest.js";
import { ROUTE_NAMES } from "./consts/routeNames.js";
import { REFERRER_COOKIE_NAME, STAG_PARTNER_COOKIE, STAG_PARTNER_KEY } from "./consts/stag.js";
import { BOTTOM_MENU, CUSTOM_PAGE_TYPE, NO_REG, PAGE, PAGE_FOR_TEST, PAGE_FOR_VIP, SEO_PAGE, TOP_MENU_TYPE } from "./consts/staticPages.js";
import { AUTOCOMPLETE_FORM_NAME, LOCAL_STORAGE_NAME, clearAllAutocompleteForm, getAutocompleteForm, removeCurrentAutocompleteForm, setAutocompleteField } from "./controllers/AutocompleteFormController.js";
import { CookieController } from "./controllers/CookieController.js";
import { default as default2 } from "./controllers/CoveryController.js";
import { cioIdentifyUser } from "./controllers/CustomerIO.js";
import { EmailServiceType } from "./controllers/EmailServiceType.js";
import { IdleTitle } from "./controllers/IdleTitle.js";
import { log } from "./controllers/Logger.js";
import { generateStaticRoutes, getStaticRoutes } from "./controllers/RouterController.js";
import { getSmartico, handleSmarticoIdentify, trackSmarticoAction, useSmartico, useSmarticoView } from "./controllers/Smartico.js";
import { useSmarticoInboxController } from "./controllers/SmarticoInbox.js";
import { StagController } from "./controllers/StagController.js";
import { StateType, StatesType } from "./controllers/StateType.js";
import { TabType, TabsType } from "./controllers/TabType.js";
import { ValdemoroController } from "./controllers/ValdemoroController.js";
import { CHANNELS_TYPE_PRIVATE, CHANNELS_TYPE_PUBLIC, default as default3 } from "./controllers/WebsocketController.js";
import { getAffiliateToCookie, setAffiliateToCookie } from "./controllers/affiliateParam.js";
import { useGlobalHandler } from "./controllers/handlerGlobalAttrs.js";
import { IndexedDBEvents, IndexedDBNames, IndexedDBStoreNames } from "./controllers/indexedDB/consts.js";
import { default as default4 } from "./controllers/indexedDB/indexedDBCreator.js";
import { useNotificationDB } from "./controllers/indexedDB/notificationsDB.js";
import { useWelcomePack } from "./controllers/useWelcomePack.js";
import { useUserTermsAcceptingPopup } from "./controllers/userTermsAcceptingPopup.js";
import { UTM_PARAMS, getUtmParamsFromCookies } from "./controllers/utmParams.js";
import { getBaseUrl, replaceBaseUrl } from "./helpers/BaseUrlHelper.js";
import { debounce } from "./helpers/DebounceHelper.js";
import { default as default5 } from "./helpers/PhoneHelpers/countryCodes.js";
import { getCountryByPhone, getPhoneCodeOfCountry } from "./helpers/PhoneHelpers/index.js";
import { filterByStatus } from "./helpers/PromoSorting.js";
import { throttle } from "./helpers/ThrottleHelper.js";
import { betSunCompletedInTour, containAchievIdInUserStatuses, isAchievement } from "./helpers/achievementHelpers.js";
import { isApiError } from "./helpers/apiErrors.js";
import { TYPE_ACTION_BUTTON, getActionsByStatus, getCssGradient, isSameHost, sortBanners } from "./helpers/bannerHelpers.js";
import { default as default6 } from "./helpers/bodyDisableScroll.js";
import { COUNT_SATOSHI_BY_CURRENCY, currencyView, parseFloatFromString, sanitizeNumber } from "./helpers/currencyHelper.js";
import { currencyOfCountry, isValidCurrency } from "./helpers/currencyOfCountry.js";
import "./helpers/dayjs.js";
import { getFirstErrorMessage } from "./helpers/documentsValidationsServerErrors.js";
import { default as default7 } from "./helpers/filterOnlyPositiveNumbers.js";
import { getErrorMessage } from "./helpers/formErrorMessageHelper.js";
import { dayMonthYear, formatDate, formatDateL, formatDateUS, getEventStatus, parseCmsDate, timeFromNow, timeFromNowUTC, timeUTC } from "./helpers/formatDate.js";
import { addScript, wait } from "./helpers/functionsHelper.js";
import { defaultCollection, filterGames, filterProviders, findGameBySeoTittleAndProducer, getGameTemplates, hasGameDemo, isGameAllowed, isLoaded, isProviderAllowed, matchGamesAlias, paramsUrlGamePage, processGame, processGameForNewAPI } from "./helpers/gameHelpers.js";
import { getGameCategoryImagePath, getGameImagePath } from "./helpers/gameImage.js";
import { useGetActiveClass } from "./helpers/getActiveClassNavMenu.js";
import { getAffiliate } from "./helpers/getAffiliate.js";
import { getDefaultLocaleByHostname } from "./helpers/getDefaultLocaleByHostname.js";
import { getDomainName } from "./helpers/getDomainName.js";
import { getGaUserId } from "./helpers/getGaUserId.js";
import { getTitleFromIdentifier } from "./helpers/getTitleFromIdentifier.js";
import { PostMessagesType, inIframe, sendPostMessageToParent } from "./helpers/iframeHelpers.js";
import { isElementInViewport, isElementInViewportHorizontally } from "./helpers/isElementInViewport.js";
import { isExistData } from "./helpers/isExistData.js";
import { default as default8 } from "./helpers/isSupportedBrowserPWA.js";
import { jackpotPrizePool, prepareJackpotsBanners } from "./helpers/jackpotsHelpers.js";
import { isLastByIndex } from "./helpers/lastItem.js";
import { getLocale } from "./helpers/localeInCookies.js";
import { DEPOSIT_WHEEL_GROUP_KEY, MART_WHEEL_GROUP_KEY, filterIssuedLootBoxes } from "./helpers/lootBoxes.js";
import { metaHrefLangsLink } from "./helpers/metaHrefLangsLink.js";
import { MIRRORS_AUTOLOGIN_ACCEPT_HEADER, MIRRORS_AUTOLOGIN_COOKIE_NAME, MIRRORS_AUTOLOGIN_DB_NAME, MIRRORS_AUTOLOGIN_HANDOVER_PATH, MIRRORS_AUTOLOGIN_RECOVERY_TOKEN_KEY, MIRRORS_AUTOLOGIN_REDEEM_PATH, MIRRORS_AUTOLOGIN_STORE_NAME, getCookieValue, getStoredMirrorsAutologinRecoveryToken, isValidMirrorsAutologinBackUrl, persistMirrorsAutologinRecoveryToken, setStoredMirrorsAutologinRecoveryToken } from "./helpers/mirrorsAutologin.js";
import { normalizeCmsHtml } from "./helpers/normalizeCmsHtml.js";
import { concatValues, getAllPaths } from "./helpers/objectsHelpers.js";
import { parseJson } from "./helpers/parseJson.js";
import { parseNoticeText } from "./helpers/parseNoticeText.js";
import { mobilePhoneAUWithDoubleCode, mobilePhoneAutoEditorForAU } from "./helpers/phoneNumberHelper.js";
import { getBrowserName, isAndroidUserAgent, isIOSUserAgent } from "./helpers/platformHelpers.js";
import { loadStartData, promiseAll, promiseMemoizer } from "./helpers/promiseHelpers.js";
import { promoFilterAndSettings, statusForTournament } from "./helpers/promoHelpers.js";
import { clearAllDepositePromocodeStorage, depositMinValueStorage, depositPromocodeShowedStorage, depositPromocodeStorage, giftPromocodeStorage } from "./helpers/promocodeStorageHelper.js";
import { findNextLevelData, getCurrentLevelData, isQuest, questSizeById, questSlugById } from "./helpers/questHelpers.js";
import { random } from "./helpers/random.js";
import { generateCaptcha } from "./helpers/recaptchaHelper.js";
import { redirectToLang } from "./helpers/redirectToLang.js";
import { getAIReferrer, getDocumentReferrer, getReferrerHostname } from "./helpers/referrerHelper.js";
import { useContentParser } from "./helpers/replaceContentVariables.js";
import { replaceCurrentYearPlaceholder, default as default9 } from "./helpers/replaceStringHelper.js";
import { isServer } from "./helpers/ssrHelpers.js";
import { filterStaticPages, normalizeUrl, prepareMapStaticPages, resolveUrlFromRoute } from "./helpers/staticPages.js";
import { nicknameReplace } from "./helpers/textFilters.js";
import { sanitizeUserTourStatuses } from "./helpers/tournaments.js";
import { getUrlSearchParams } from "./helpers/urlHelpers.js";
import { useCurrencyConfig } from "./helpers/useCurrencyConfig.js";
import { UsePing } from "./helpers/usePinger.js";
import { getUserAgentPlatform } from "./helpers/userAgentPlatform.js";
import { default as default10 } from "./helpers/vipStatusHelper.js";
import { getResponseConfig, localeHostname } from "./helpers/workbox.js";
import { CurrentPage } from "./models/CMS.js";
import { PaymentLibMethodsTypes } from "./models/PaymentsLib.js";
import { EventsNotice, WSBettingNotificationName, WSNotificationName } from "./models/WSnotices.js";
import { AUTH_PROVIDERS_MAP } from "./models/authProviders.js";
import { CloudflareChallengeReason } from "./models/cloudflareChallenge.js";
import { EnumContextFields, EnumFormFields } from "./models/common.js";
import { CompPointRatesTypes, CompPointTypes, CompPointsTypes, allType } from "./models/enums/compPoints.js";
import { Currencies, currencyCodes, currencyCodesOfCountry } from "./models/enums/currencies.js";
import { FormFields } from "./models/enums/formFields.js";
import { GameMode, SlugCategoriesGames } from "./models/enums/gamesConsts.js";
import { IbizaKeysValidation } from "./models/enums/ibiza.js";
import { EnumLootboxState, GiftLevelTypes, Mode } from "./models/enums/lootboxes.js";
import { PromoType, STATUS_PROMO, TournamentStrategy, keyForPoints } from "./models/enums/tournaments.js";
import { GameDevices, GameDisableGeoStatus, ProvidersNames } from "./models/game.js";
import { promocodes } from "./models/lootboxes.js";
import { Widgets } from "./models/mainWidget.js";
import { InboxCategories, InboxReadStatus } from "@smartico/public-api";
import { CURRENCY } from "./models/winners.js";
import { BUS_EVENTS, EventBus, eventBusPlugin } from "./plugins/EventBus.js";
import { fetchCmsPageOnce, loadCMSPages, loadCMSSnippets, loadCurrentStaticPage, loadStaticPages } from "./services/CMS.js";
import { ActionsTransaction, IPlayerPaymentState, TypeSystemPayment } from "./services/api/DTO/cashbox.js";
import { UserCouponStatuses } from "./services/api/DTO/couponePromoCodes.js";
import { DocumentStatuses, DocumentType } from "./services/api/DTO/documents.js";
import { AcceptsGamesVariants } from "./services/api/DTO/gamesDTO.js";
import { GiftState } from "./services/api/DTO/gifts.js";
import { FormComponentName, SideMetricsErrorsValidationForm } from "./services/api/DTO/metrics.js";
import { UserAccountLicense } from "./services/api/DTO/playerDTO.js";
import { http, isHttpError } from "./services/api/http.js";
import { default as default11 } from "./services/api/i18nMessages.js";
import { loadAllFilesFromCMSReq, loadCMSPagesReq, loadCMSSnippetsReq, loadPageContentFromCmsReq } from "./services/api/requests/CMS.js";
import { checkEmail, registerUser, signIn, signOut, userAccessCheckReq } from "./services/api/requests/auth.js";
import { loadBannersConfigReq } from "./services/api/requests/banners.js";
import { sendTransactionMetricReq } from "./services/api/requests/cashbox.js";
import { fetchCurrentIPReq, sendContactMessageReq, sendPWAEventReq } from "./services/api/requests/common.js";
import { exchangeCompPointRateBySlug, exchangeToMoneyReq, loadCompPointRateBySlug, loadRatesMoneyReq, loadUserCompPointsReq } from "./services/api/requests/compPoints.js";
import { loadAdditionalDepositGiftsConfigReq, loadBettingConfigReq, loadCashboxPresetsReq, loadCurrencyConfigReq, loadDailyBonusConfigReq, loadDisabledBonusesConfigReq, loadDisabledProvidersConfigReq, loadEnabledGamesConfigReq, loadExcludedPromoStagsReq, loadFooterPaymentsConfigReq, loadGamesAliasesConfigReq, loadGamesSearchMetaTagsConfigReq, loadLimitsDepositConfigReq, loadMainWidgetConfigReq, loadManageWithdrawConfigReq, loadManagersConfigReq, loadModifyGiftsConfigReq, loadReferralProgramConfigReq, loadStagByReferNameReq, loadSurveyConfigReq, loadVipAdventuresConfigReq, loadVipProgramConfigReq, loadWelcomeOfferConfigReq } from "./services/api/requests/configs.js";
import { getClientContext } from "./services/api/requests/context.js";
import { activeCouponReq } from "./services/api/requests/couponePromoCodes.js";
import { deleteDocument, loadDocuments, uploadDocuments } from "./services/api/requests/documents.js";
import { fetchAddFavoriteGamesCount, fetchDeleteGameFromFavorites, fetchFavoriteGames, loadCategoriesFileConfigRequest, loadFilteredGames, loadGameBySeoTitleReq, loadGameBySlugReq, loadGameLaunchOptionsReq, loadGamesByIdsReq, loadGamesCategoriesReq, loadGamesCategoryReq, loadGamesDataByFilter, loadGamesJackpotsReq, loadGamesProvidersReq, loadLastGamesReq, loadPlayaRecommendationsReq, loadRandomGame } from "./services/api/requests/games.js";
import { loadFoundGames } from "./services/api/requests/gamesSearch.js";
import { activateBonusesReq, activateFreespinsReq, cancelBonusesReq, cancelDepositBonusesReq, cancelFreespinsReq, cancelInfoBonusesReq, cancelRegistrationBonusesReq, getDepositBonusesReq, getPlayerBonusesReq, getPlayerFreespinsReq, getRegistrationBonusesReq } from "./services/api/requests/gifts.js";
import { loadCountriesReq, loadCryptoExchangeRatesReq, loadCurrenciesReq, loadProjectInfoReq } from "./services/api/requests/info.js";
import { getJackpotWinnersReq, loadJackpotsList } from "./services/api/requests/jackpots.js";
import { loadLogoConfigReq } from "./services/api/requests/logo.js";
import { activateLootboxReq, getLootboxesReq, loadBetBonusReq, loadMockLootboxWheelConfigs, loadMockLootboxWheelSegmentsConfigs } from "./services/api/requests/lootbox.js";
import { getLotteryByIDReq, getLotteryStatusByIDReq, loadLotteriesListReq, loadLotteriesStatusesReq } from "./services/api/requests/lotteries.js";
import { loadManagePagesConfigReq } from "./services/api/requests/managePages.js";
import { UtmMetricsActions, getUtmMetricsLogAction, sendMetricsErrorsValidationForm, sendTransactionToCovery, sendUtmSendMetrics, sendUtmSetMetrics } from "./services/api/requests/metrics.js";
import { loadLocalesReq, updateLocalesReq } from "./services/api/requests/multilang.js";
import { loadNotificationCenterSubscriptionReq } from "./services/api/requests/notificationCenter.js";
import { gameStartObserve } from "./services/api/requests/performance.js";
import { activateTwoFactorReq, activateUserCouponReq, cancelWithdrawRequestByID, changePlayerGroup, closeUserSessionByIdReq, confirmEmailResendReg, confirmPlayerReq, deleteDepositBonusCodeReq, deleteTwoFactorReq, depositInsuranceClaimReq, depositInsuranceStatusReq, disconnectAuthProviderReq, getAuthProvidersReq, getUserAuthProvidersReq, leadPlayerStartSeasonInfoReq, loadAvailableBonusesReq, loadBettingPlayerSettingsRequest, loadFreshChatRestoreIdReq, loadPlayerFieldsInfoRequest, loadPlayerPayments, loadTwoFactorReq, loadUserActiveSessionsReq, loadUserBalanceReq, loadUserBettingBonuses, loadUserGameHistoryReq, loadUserProfileReq, loadUserSettingsReq, loadUserStatsReq, loadUserSubscriptionsReq, putUserSubscriptionReq, restorePasswordRequestReq, restorePasswordRestoreReq, seasonsActiveReq, selectUserWalletReq, sendFreshChatRestoreIdReq, sendUserDataReq, setDepositBonusCodeReq, updateAuthDetailsProvidersReq, updateBonusSettingsReq, updateUserPasswordReq } from "./services/api/requests/player.js";
import { ClaimReferralCodeError, CreateReferralCodeError, LoadReferralCodesError, claimReferralCodeReq, createReferralCodeReq, loadReferralCodesReq } from "./services/api/requests/referral.js";
import { createSourceOfFundsSurveyTicketReq } from "./services/api/requests/sourceOfFundsSurvey.js";
import { loadWinnersReq } from "./services/api/requests/stats.js";
import { loadAllStatuses } from "./services/api/requests/statuses.js";
import { getSumsubAccessTokenDirectReq, getSumsubTokenReq, getSumsubVerificationStatusReq } from "./services/api/requests/sumsub.js";
import { chooseTournamentReq, loadBatchTournamentStatusesReq, loadQuestDataReq, loadRecentTournamentsReq, loadTournamentByIdReq, loadTournamentsListReq, loadUserTournamentsReq, updateUserStatusesReq } from "./services/api/requests/tournaments.js";
import { confirmUserLimitChangeReq, createNewUserLimitReq, deleteUserLimitReq, loadUserLimitsReq, updateUserLimitReq } from "./services/api/requests/userLimits.js";
import { loadVipAdventuresConfigFile, loadVipStatusProgress } from "./services/api/requests/vipAdventures.js";
import { loadWebsocketAuthorizeReq, loadWebsocketTokenReq } from "./services/api/requests/websocket.js";
import { checkEmailVerify, createLogin, createLoginTwoFactor, createLogout, createRegistration } from "./services/auth.js";
import { disconnectAuthProvider, loadAuthProviders, loadUserAuthProviders } from "./services/authProviders.js";
import { loadBanners } from "./services/banners.js";
import { addBonusNotificationItem, loadSocketConnection } from "./services/betting.js";
import { useCashBoxService } from "./services/cashbox.js";
import { checkIsNativePWA, loadCountries, loadCryptoExchangeRates, loadCurrencies, loadCurrentIP, loadProjectInfo, loadStagByReferName, sendPWAEvent, subscribeToStandaloneMQL } from "./services/common.js";
import { exchangeBySlug, exchangeToMoney, getGameInfo, loadRates, loadRatesMoney, loadUserCompPoints, sortRates } from "./services/compPoints.js";
import { loadBettingConfig, loadCurrencyConfig, loadExcludedPromoStags, loadLimitsDepositConfig, loadMainWidgetConfig, loadReferralProgramConfig, loadSearchMetaTagsConfig, loadVipProgramConfig, loadWelcomeOfferConfig } from "./services/configs.js";
import { useFooterPayments } from "./services/footerPayments.js";
import { addGameToFavorites, deleteGameFromFavorites, getMenuCategoriesBySlug, getRandomGame, initCollection, loadCategoriesFileConfig, loadData, loadEnableGamesConfig, loadFavoriteGames, loadGameBySeoTitle, loadGameBySlug, loadGameLaunchUrl, loadGamesCategories, loadGamesCategory, loadGamesJackpots, loadGamesProviders, loadLastGames } from "./services/games.js";
import { activationBonus, activationFreespins, cancelsBonus, cancelsFreespins, loadAdditionalDepositGifts, loadCancelInfo, loadDailyBonusConfig, loadDepositGiftsData, loadDisabledBonuses, loadFSGiftsData, loadGiftsData, loadModifyGiftsConfig, loadRegistrationGiftsData } from "./services/gifts.js";
import { getJackpotWinners, loadJackpots } from "./services/jackpots.js";
import { loadLevelsData } from "./services/levels.js";
import { changeLocale, loadLocales, updateLocale } from "./services/localization.js";
import { loadLogoConfig } from "./services/logo.js";
import { loadLootboxesList, loadMockSegmentsWheel, loadMockWheel, loadPageContentFormCMS, loadPageContentFormCMSBySlug, loadPrizeOfLootbox, loadRedeemableSpinInfo } from "./services/lootboxes.js";
import { loadLotteriesList, loadLotteryByID, loadLotteryStatusByID, loadLotteryStatuses } from "./services/lotteries.js";
import { loadPagesConfig } from "./services/managePages.js";
import { usePaymentsAPI } from "./services/paymentsAPI.js";
import { loadPlayaFallbackPage, loadPlayaPage } from "./services/playa.js";
import { loadDisabledGamesProviders } from "./services/providers.js";
import { claimReferralCode, createReferralCode, loadReferralCodes } from "./services/referral.js";
import { createSourceOfFundsSurveyTicket } from "./services/sourceOfFundsSurvey.js";
import { loadWinners } from "./services/stats.js";
import { chooseTournament, loadCurrentUserTourStatusesBatch, loadQuestsData, loadRecentTournaments, loadTournamentBySlug, loadTournaments, loadUserTournaments, updateUserTourStatuses } from "./services/tournaments.js";
import { activateBettingCoupon, activateTwoFactor, activateUserCoupon, changeUserToGroup, checkUserState, claimDepositInsurance, closeUserSessionById, confirmEmailResend, confirmPlayer, confirmUserLimitChange, createNewUserLimit, deleteDepositBonusCode, deleteTwoFactor, deleteUserDoc, deleteUserLimit, leadPlayerStartSeasonInfo, loadActiveSeason, loadAvailableBonusesStatus, loadBettingPlayerSettings, loadDepositInsuranceStatus, loadFreshChatRestoreId, loadPlayerFieldsInfo, loadSumsubToken, loadSumsubVerificationStatus, loadTwoFactor, loadUserActiveSessions, loadUserBonuses, loadUserDocs, loadUserGameHistory, loadUserLimits, loadUserManager, loadUserProfile, loadUserSettings, loadUserStats, loadUserSubscriptions, putUserSubscription, resetActiveDepositGift, restorePasswordRequest, restorePasswordRestore, sendFreshChatRestoreId, sendUserData, setDepositBonusCode, updateAuthDetailsProviders, updateUserLimit, updateUserPassword, uploadUserDoc, useBonuses, userAccessCheck } from "./services/user.js";
import { useUserBalanceService } from "./services/userBalance.js";
import { useVipAdventuresService } from "./services/vipAdventures.js";
import { useCMS } from "./store/CMS.js";
import { useAchievements } from "./store/achievements.js";
import { useAuthProvidersStore } from "./store/authProviders.js";
import { useBannerStore } from "./store/banners.js";
import { useCashboxStore } from "./store/cashboxStore.js";
import { useCommon } from "./store/common.js";
import { checkHasAvailableCards, useRedeemableCompPointsStore } from "./store/compPoints/redeemableCompPointsStore.js";
import { useStatusCompPointsStore } from "./store/compPoints/statusCompPointsStore.js";
import { useConfigStore } from "./store/configStore.js";
import { useContextStore } from "./store/context.js";
import { CHAT_LIVECHAT, DEFAULT_CHAT, RESERVE_CHAT, useEnabledChatStore } from "./store/enabledChat.js";
import { useEnvironments } from "./store/environments.js";
import { useFreshChatStore } from "./store/freshChat.js";
import { useGameCurrent } from "./store/games/gameCurrent.js";
import { useGamesCategory } from "./store/games/gamesCategory.js";
import { useGamesFavorite } from "./store/games/gamesFavorite.js";
import { useGamesProviders } from "./store/games/gamesProviders.js";
import { useGamesCommon } from "./store/games/gamesStore.js";
import { useGiftsStore } from "./store/gifts.js";
import { useJackpots } from "./store/jackpots.js";
import { useLevelsStore } from "./store/levels/levelsStore.js";
import { useLivechatStore } from "./store/liveChat.js";
import { useLogoStore } from "./store/logoStore.js";
import { useLootboxesStore } from "./store/lootboxes.js";
import { useLotteriesStore } from "./store/lotteries.js";
import { useMultilangStore } from "./store/multilang.js";
import { useNoticesStore } from "./store/notices.js";
import { usePWA } from "./store/pwa.js";
import { questMock } from "./store/quest/questMock.js";
import { useQuestStore } from "./store/quest/questStore.js";
import { useReferral } from "./store/referral.js";
import { useRocketLootboxesStore } from "./store/rocketLootboxes.js";
import { useRootStore } from "./store/root.js";
import { useSettings } from "./store/settings.js";
import { useSmarticoInboxStore } from "./store/smarticoInbox.js";
import { useTournamentsStore } from "./store/tournaments/tournamentsStore.js";
import { useUIStore } from "./store/ui.js";
import { useManagePages } from "./store/useManagePages.js";
import { StreakWidgetState, useStreakRewards } from "./store/user/streakRewards.js";
import { useUserBalance } from "./store/user/userBalance.js";
import { useUserDocuments } from "./store/user/userDocuments.js";
import { userGamesHistory } from "./store/user/userGamesHistory.js";
import { useUserInfo } from "./store/user/userInfo.js";
import { useUserLimits } from "./store/user/userLimits.js";
import { useUserSecurity } from "./store/user/userSecurity.js";
import { useUserStatuses } from "./store/user/userStatuses.js";
import { useUserVerificationSumsub } from "./store/user/userVerificationSumsub.js";
import { parseAdventuresTitleDayConfig, parseGiftAdventureTitle, useVipAdventures } from "./store/user/vipAdventures.js";
import { useWinners } from "./store/winners.js";
import { useJackpotWinners } from "./store/winnersJackpot.js";
import { default as default12 } from "dayjs";
export {
  AUTH_PROVIDERS_MAP,
  AUTOCOMPLETE_FORM_NAME,
  AcceptsGamesVariants,
  ActionsTransaction,
  BANNER_CATEGORY_131811_SHOW,
  BANNER_CATEGORY_131811__HIDE,
  BANNER_CATEGORY_JACKPOTS,
  BANNER_CATEGORY_TERMS_CONDITIONS,
  BOTTOM_MENU,
  BUS_EVENTS,
  BrowserList,
  CHANNELS_TYPE_PRIVATE,
  CHANNELS_TYPE_PUBLIC,
  CHAT_LIVECHAT,
  COUNT_SATOSHI_BY_CURRENCY,
  CURRENCY,
  CUSTOM_PAGE_TYPE,
  ClaimReferralCodeError,
  CloudflareChallengeReason,
  CompPointRatesTypes,
  CompPointTypes,
  CompPointsTypes,
  CookieController,
  default2 as CoveryController,
  CreateReferralCodeError,
  Currencies,
  CurrentPage,
  DEFAULT_CHAT,
  DEFAULT_QUEST_SIZE,
  DEPOSIT_WHEEL_GROUP_KEY,
  DocumentStatuses,
  DocumentType,
  EmailServiceType,
  EnumContextFields,
  EnumFormFields,
  EnumLootboxState,
  EventBus,
  EventsNotice,
  FE_API_PREFIX,
  FormComponentName,
  FormFields,
  GameDevices,
  GameDisableGeoStatus,
  GameMode,
  GiftLevelTypes,
  GiftState,
  IPlayerPaymentState,
  IbizaKeysValidation,
  IdleTitle,
  InboxCategories,
  InboxReadStatus,
  default4 as IndexedDBController,
  IndexedDBEvents,
  IndexedDBNames,
  IndexedDBStoreNames,
  LIMIT_TYPE_COOLING_OFF,
  LIMIT_TYPE_DEPOSIT,
  LOCAL_STORAGE_NAME,
  LoadReferralCodesError,
  MART_WHEEL_GROUP_KEY,
  MIRRORS_AUTOLOGIN_ACCEPT_HEADER,
  MIRRORS_AUTOLOGIN_COOKIE_NAME,
  MIRRORS_AUTOLOGIN_DB_NAME,
  MIRRORS_AUTOLOGIN_HANDOVER_PATH,
  MIRRORS_AUTOLOGIN_RECOVERY_TOKEN_KEY,
  MIRRORS_AUTOLOGIN_REDEEM_PATH,
  MIRRORS_AUTOLOGIN_STORE_NAME,
  Mode,
  NO_REG,
  PAGE,
  PAGE_FOR_TEST,
  PAGE_FOR_VIP,
  PAYMENT_HIDE_SOFORT,
  PaymentLibMethodsTypes,
  PostMessagesType,
  PromoType,
  ProvidersNames,
  REFERRER_COOKIE_NAME,
  RESERVE_CHAT,
  ROUTE_NAMES,
  SEO_PAGE,
  STAG_PARTNER_COOKIE,
  STAG_PARTNER_KEY,
  STATUSES_GIFT_ISSUED,
  STATUSES_LOST_GIFT,
  STATUS_PROMO,
  SideMetricsErrorsValidationForm,
  SlugCategoriesGames,
  StagController,
  StateType,
  StatesType,
  StreakWidgetState,
  TOP_MENU_TYPE,
  TOURNAMENT_IDS_FOR_ACHIEV,
  TOUR_ID_ACHIEV_SPIN_COUNT,
  TYPE_ACTION_BUTTON,
  TYPE_GIFT_BONUS,
  TYPE_GIFT_DEPOSIT,
  TYPE_GIFT_FS,
  TYPE_GIFT_REGISTRATION,
  TabType,
  TabsType,
  TournamentStrategy,
  TypeSystemPayment,
  UTM_PARAMS,
  UsePing,
  UserAccountLicense,
  UserCouponStatuses,
  UtmMetricsActions,
  ValdemoroController,
  WSBettingNotificationName,
  WSNotificationName,
  default3 as WebsocketController,
  Widgets,
  activateBettingCoupon,
  activateBonusesReq,
  activateFreespinsReq,
  activateLootboxReq,
  activateTwoFactor,
  activateTwoFactorReq,
  activateUserCoupon,
  activateUserCouponReq,
  activationBonus,
  activationFreespins,
  activeCouponReq,
  addBonusNotificationItem,
  addGameToFavorites,
  addScript,
  allType,
  betSunCompletedInTour,
  default6 as bodyDisableScroll,
  cancelBonusesReq,
  cancelDepositBonusesReq,
  cancelFreespinsReq,
  cancelInfoBonusesReq,
  cancelRegistrationBonusesReq,
  cancelWithdrawRequestByID,
  cancelsBonus,
  cancelsFreespins,
  changeLocale,
  changePlayerGroup,
  changeUserToGroup,
  checkEmail,
  checkEmailVerify,
  checkHasAvailableCards,
  checkIsNativePWA,
  checkUserState,
  chooseTournament,
  chooseTournamentReq,
  cioIdentifyUser,
  claimDepositInsurance,
  claimReferralCode,
  claimReferralCodeReq,
  clearAllAutocompleteForm,
  clearAllDepositePromocodeStorage,
  closeUserSessionById,
  closeUserSessionByIdReq,
  concatValues,
  confirmEmailResend,
  confirmEmailResendReg,
  confirmPlayer,
  confirmPlayerReq,
  confirmUserLimitChange,
  confirmUserLimitChangeReq,
  containAchievIdInUserStatuses,
  default5 as countryCodes,
  createLogin,
  createLoginTwoFactor,
  createLogout,
  createNewUserLimit,
  createNewUserLimitReq,
  createReferralCode,
  createReferralCodeReq,
  createRegistration,
  createSourceOfFundsSurveyTicket,
  createSourceOfFundsSurveyTicketReq,
  createUnityCore,
  currencyCodes,
  currencyCodesOfCountry,
  currencyOfCountry,
  currencyView,
  dayMonthYear,
  default12 as dayjs,
  debounce,
  defaultCollection,
  deleteDepositBonusCode,
  deleteDepositBonusCodeReq,
  deleteDocument,
  deleteGameFromFavorites,
  deleteTwoFactor,
  deleteTwoFactorReq,
  deleteUserDoc,
  deleteUserLimit,
  deleteUserLimitReq,
  depositInsuranceClaimReq,
  depositInsuranceStatusReq,
  depositMinValueStorage,
  depositPromocodeShowedStorage,
  depositPromocodeStorage,
  disconnectAuthProvider,
  disconnectAuthProviderReq,
  enableCategoriesPage,
  eventBusPlugin,
  exchangeBySlug,
  exchangeCompPointRateBySlug,
  exchangeToMoney,
  exchangeToMoneyReq,
  fetchAddFavoriteGamesCount,
  fetchCmsPageOnce,
  fetchCurrentIPReq,
  fetchDeleteGameFromFavorites,
  fetchFavoriteGames,
  filterByStatus,
  filterGames,
  filterIssuedLootBoxes,
  default7 as filterOnlyPositiveNumbers,
  filterProviders,
  filterStaticPages,
  findGameBySeoTittleAndProducer,
  findNextLevelData,
  formatDate,
  formatDateL,
  formatDateUS,
  gameStartObserve,
  generateCaptcha,
  generateStaticRoutes,
  getAIReferrer,
  getActionsByStatus,
  getAffiliate,
  getAffiliateToCookie,
  getAllPaths,
  getAuthProvidersReq,
  getAutocompleteForm,
  getBaseUrl,
  getBrowserName,
  getClientContext,
  getCookieValue,
  getCountryByPhone,
  getCssGradient,
  getCurrentLevelData,
  getDefaultLocaleByHostname,
  getDepositBonusesReq,
  getDocumentReferrer,
  getDomainName,
  getErrorMessage,
  getEventStatus,
  getFirstErrorMessage,
  getGaUserId,
  getGameCategoryImagePath,
  getGameImagePath,
  getGameInfo,
  getGameTemplates,
  getJackpotWinners,
  getJackpotWinnersReq,
  getLocale,
  getLootboxesReq,
  getLotteryByIDReq,
  getLotteryStatusByIDReq,
  getMenuCategoriesBySlug,
  getPhoneCodeOfCountry,
  getPlayerBonusesReq,
  getPlayerFreespinsReq,
  getRandomGame,
  getReferrerHostname,
  getRegistrationBonusesReq,
  getResponseConfig,
  getSmartico,
  getStaticRoutes,
  getStoredMirrorsAutologinRecoveryToken,
  getSumsubAccessTokenDirectReq,
  getSumsubTokenReq,
  getSumsubVerificationStatusReq,
  getTitleFromIdentifier,
  getUnityAdapter,
  getUnityConfig,
  getUrlSearchParams,
  getUserAgentPlatform,
  getUserAuthProvidersReq,
  getUtmMetricsLogAction,
  getUtmParamsFromCookies,
  giftPromocodeStorage,
  handleSmarticoIdentify,
  hasGameDemo,
  http,
  default11 as i18nMessages,
  inIframe,
  initCollection,
  isAchievement,
  isAndroidUserAgent,
  isApiError,
  isElementInViewport,
  isElementInViewportHorizontally,
  isExistData,
  isGameAllowed,
  isHttpError,
  isIOSUserAgent,
  isLastByIndex,
  isLoaded,
  isProviderAllowed,
  isQuest,
  isSameHost,
  isServer,
  default8 as isSupportedBrowserPWA,
  isUnityCoreInitialized,
  isValidCurrency,
  isValidMirrorsAutologinBackUrl,
  jackpotPrizePool,
  keyForPoints,
  leadPlayerStartSeasonInfo,
  leadPlayerStartSeasonInfoReq,
  loadActiveSeason,
  loadAdditionalDepositGifts,
  loadAdditionalDepositGiftsConfigReq,
  loadAllFilesFromCMSReq,
  loadAllStatuses,
  loadAuthProviders,
  loadAvailableBonusesReq,
  loadAvailableBonusesStatus,
  loadBanners,
  loadBannersConfigReq,
  loadBatchTournamentStatusesReq,
  loadBetBonusReq,
  loadBettingConfig,
  loadBettingConfigReq,
  loadBettingPlayerSettings,
  loadBettingPlayerSettingsRequest,
  loadCMSPages,
  loadCMSPagesReq,
  loadCMSSnippets,
  loadCMSSnippetsReq,
  loadCancelInfo,
  loadCashboxPresetsReq,
  loadCategoriesFileConfig,
  loadCategoriesFileConfigRequest,
  loadCompPointRateBySlug,
  loadCountries,
  loadCountriesReq,
  loadCryptoExchangeRates,
  loadCryptoExchangeRatesReq,
  loadCurrencies,
  loadCurrenciesReq,
  loadCurrencyConfig,
  loadCurrencyConfigReq,
  loadCurrentIP,
  loadCurrentStaticPage,
  loadCurrentUserTourStatusesBatch,
  loadDailyBonusConfig,
  loadDailyBonusConfigReq,
  loadData,
  loadDepositGiftsData,
  loadDepositInsuranceStatus,
  loadDisabledBonuses,
  loadDisabledBonusesConfigReq,
  loadDisabledGamesProviders,
  loadDisabledProvidersConfigReq,
  loadDocuments,
  loadEnableGamesConfig,
  loadEnabledGamesConfigReq,
  loadExcludedPromoStags,
  loadExcludedPromoStagsReq,
  loadFSGiftsData,
  loadFavoriteGames,
  loadFilteredGames,
  loadFooterPaymentsConfigReq,
  loadFoundGames,
  loadFreshChatRestoreId,
  loadFreshChatRestoreIdReq,
  loadGameBySeoTitle,
  loadGameBySeoTitleReq,
  loadGameBySlug,
  loadGameBySlugReq,
  loadGameLaunchOptionsReq,
  loadGameLaunchUrl,
  loadGamesAliasesConfigReq,
  loadGamesByIdsReq,
  loadGamesCategories,
  loadGamesCategoriesReq,
  loadGamesCategory,
  loadGamesCategoryReq,
  loadGamesDataByFilter,
  loadGamesJackpots,
  loadGamesJackpotsReq,
  loadGamesProviders,
  loadGamesProvidersReq,
  loadGamesSearchMetaTagsConfigReq,
  loadGiftsData,
  loadJackpots,
  loadJackpotsList,
  loadLastGames,
  loadLastGamesReq,
  loadLevelsData,
  loadLimitsDepositConfig,
  loadLimitsDepositConfigReq,
  loadLocales,
  loadLocalesReq,
  loadLogoConfig,
  loadLogoConfigReq,
  loadLootboxesList,
  loadLotteriesList,
  loadLotteriesListReq,
  loadLotteriesStatusesReq,
  loadLotteryByID,
  loadLotteryStatusByID,
  loadLotteryStatuses,
  loadMainWidgetConfig,
  loadMainWidgetConfigReq,
  loadManagePagesConfigReq,
  loadManageWithdrawConfigReq,
  loadManagersConfigReq,
  loadMockLootboxWheelConfigs,
  loadMockLootboxWheelSegmentsConfigs,
  loadMockSegmentsWheel,
  loadMockWheel,
  loadModifyGiftsConfig,
  loadModifyGiftsConfigReq,
  loadNotificationCenterSubscriptionReq,
  loadPageContentFormCMS,
  loadPageContentFormCMSBySlug,
  loadPageContentFromCmsReq,
  loadPagesConfig,
  loadPlayaFallbackPage,
  loadPlayaPage,
  loadPlayaRecommendationsReq,
  loadPlayerFieldsInfo,
  loadPlayerFieldsInfoRequest,
  loadPlayerPayments,
  loadPrizeOfLootbox,
  loadProjectInfo,
  loadProjectInfoReq,
  loadQuestDataReq,
  loadQuestsData,
  loadRandomGame,
  loadRates,
  loadRatesMoney,
  loadRatesMoneyReq,
  loadRecentTournaments,
  loadRecentTournamentsReq,
  loadRedeemableSpinInfo,
  loadReferralCodes,
  loadReferralCodesReq,
  loadReferralProgramConfig,
  loadReferralProgramConfigReq,
  loadRegistrationGiftsData,
  loadSearchMetaTagsConfig,
  loadSocketConnection,
  loadStagByReferName,
  loadStagByReferNameReq,
  loadStartData,
  loadStaticPages,
  loadSumsubToken,
  loadSumsubVerificationStatus,
  loadSurveyConfigReq,
  loadTournamentByIdReq,
  loadTournamentBySlug,
  loadTournaments,
  loadTournamentsListReq,
  loadTwoFactor,
  loadTwoFactorReq,
  loadUserActiveSessions,
  loadUserActiveSessionsReq,
  loadUserAuthProviders,
  loadUserBalanceReq,
  loadUserBettingBonuses,
  loadUserBonuses,
  loadUserCompPoints,
  loadUserCompPointsReq,
  loadUserDocs,
  loadUserGameHistory,
  loadUserGameHistoryReq,
  loadUserLimits,
  loadUserLimitsReq,
  loadUserManager,
  loadUserProfile,
  loadUserProfileReq,
  loadUserSettings,
  loadUserSettingsReq,
  loadUserStats,
  loadUserStatsReq,
  loadUserSubscriptions,
  loadUserSubscriptionsReq,
  loadUserTournaments,
  loadUserTournamentsReq,
  loadVipAdventuresConfigFile,
  loadVipAdventuresConfigReq,
  loadVipProgramConfig,
  loadVipProgramConfigReq,
  loadVipStatusProgress,
  loadWebsocketAuthorizeReq,
  loadWebsocketTokenReq,
  loadWelcomeOfferConfig,
  loadWelcomeOfferConfigReq,
  loadWinners,
  loadWinnersReq,
  localeHostname,
  log,
  matchGamesAlias,
  metaHrefLangsLink,
  mobilePhoneAUWithDoubleCode,
  mobilePhoneAutoEditorForAU,
  nicknameReplace,
  normalizeCmsHtml,
  normalizeUrl,
  paramsUrlGamePage,
  parseAdventuresTitleDayConfig,
  parseCmsDate,
  parseFloatFromString,
  parseGiftAdventureTitle,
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
  promocodes,
  putUserSubscription,
  putUserSubscriptionReq,
  questMock,
  questSizeById,
  questSlugById,
  random,
  redirectToLang,
  registerUser,
  removeCurrentAutocompleteForm,
  replaceBaseUrl,
  replaceCurrentYearPlaceholder,
  default9 as replaceStringHelper,
  resetActiveDepositGift,
  resolveUrlFromRoute,
  restorePasswordRequest,
  restorePasswordRequestReq,
  restorePasswordRestore,
  restorePasswordRestoreReq,
  sanitizeNumber,
  sanitizeUserTourStatuses,
  seasonsActiveReq,
  selectUserWalletReq,
  sendContactMessageReq,
  sendFreshChatRestoreId,
  sendFreshChatRestoreIdReq,
  sendMetricsErrorsValidationForm,
  sendPWAEvent,
  sendPWAEventReq,
  sendPostMessageToParent,
  sendTransactionMetricReq,
  sendTransactionToCovery,
  sendUserData,
  sendUserDataReq,
  sendUtmSendMetrics,
  sendUtmSetMetrics,
  setAffiliateToCookie,
  setAutocompleteField,
  setDepositBonusCode,
  setDepositBonusCodeReq,
  setStoredMirrorsAutologinRecoveryToken,
  setUnityAdapters,
  setUnityConfig,
  signIn,
  signOut,
  sortBanners,
  sortRates,
  statusForTournament,
  subscribeToStandaloneMQL,
  throttle,
  timeFromNow,
  timeFromNowUTC,
  timeUTC,
  trackSmarticoAction,
  updateAuthDetailsProviders,
  updateAuthDetailsProvidersReq,
  updateBonusSettingsReq,
  updateLocale,
  updateLocalesReq,
  updateUserLimit,
  updateUserLimitReq,
  updateUserPassword,
  updateUserPasswordReq,
  updateUserStatusesReq,
  updateUserTourStatuses,
  uploadDocuments,
  uploadUserDoc,
  useAchievements,
  useAuthProvidersStore,
  useBannerStore,
  useBonuses,
  useCMS,
  useCashBoxService,
  useCashboxStore,
  useCommon,
  useConfigStore,
  useContentParser,
  useContextStore,
  useCurrencyConfig,
  useEnabledChatStore,
  useEnvironments,
  useFooterPayments,
  useFreshChatStore,
  useGameCurrent,
  useGamesCategory,
  useGamesCommon,
  useGamesFavorite,
  useGamesProviders,
  useGetActiveClass,
  useGiftsStore,
  useGlobalHandler,
  useJackpotWinners,
  useJackpots,
  useLevelsStore,
  useLivechatStore,
  useLogoStore,
  useLootboxesStore,
  useLotteriesStore,
  useManagePages,
  useMultilangStore,
  useNoticesStore,
  useNotificationDB,
  usePWA,
  usePaymentsAPI,
  useQuestStore,
  useRedeemableCompPointsStore,
  useReferral,
  useRocketLootboxesStore,
  useRootStore,
  useSettings,
  useSmartico,
  useSmarticoInboxController,
  useSmarticoInboxStore,
  useSmarticoView,
  useStatusCompPointsStore,
  useStreakRewards,
  useTournamentsStore,
  useUIStore,
  useUserBalance,
  useUserBalanceService,
  useUserDocuments,
  useUserInfo,
  useUserLimits,
  useUserSecurity,
  useUserStatuses,
  useUserTermsAcceptingPopup,
  useUserVerificationSumsub,
  useVipAdventures,
  useVipAdventuresService,
  useWelcomePack,
  useWinners,
  userAccessCheck,
  userAccessCheckReq,
  userGamesHistory,
  default10 as vipStatusHelper,
  wait
};
//# sourceMappingURL=index.js.map
