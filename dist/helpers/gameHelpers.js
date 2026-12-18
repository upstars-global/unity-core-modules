import { storeToRefs } from "pinia";
import { getUnityConfig } from "../core/registry.js";
import { SlugCategoriesGames } from "../models/enums/gamesConsts.js";
import { GameDisableGeoStatus } from "../models/game.js";
import { useCommon } from "../store/common.js";
import { useContextStore } from "../store/context.js";
import { useRootStore } from "../store/root.js";
import { getGameImagePath } from "./gameImage.js";
function findGameBySeoTittleAndProducerWithDuplicate(gamesCollection, { producer, seoTitle }) {
  const rootStore = useRootStore();
  return gamesCollection.filter((game) => {
    return game.devices.length > 1 || game.devices.includes(rootStore.isMobile ? "mobile" : "desktop");
  }).find(({ seo_title: seoTitleItem, provider: providerItem }) => {
    return producer === providerItem && seoTitleItem === seoTitle;
  });
}
function findGameBySeoTittleAndProducer(gamesCollection, { producer, seoTitle }) {
  return findGameBySeoTittleAndProducerWithDuplicate(gamesCollection, { producer, seoTitle });
}
function defaultCollection() {
  return {
    data: [],
    pagination: {
      current_page: 0,
      next_page: void 0,
      prev_page: void 0,
      total_pages: 0,
      total_count: 0
    }
  };
}
function getCountryCode() {
  const { currentIpInfo } = storeToRefs(useCommon());
  return currentIpInfo.value?.country_code;
}
function isProviderAllowed(providerId, disabledMap, country) {
  if (!disabledMap) {
    return true;
  }
  const rules = disabledMap[providerId];
  if (!rules) {
    return true;
  }
  if (rules === GameDisableGeoStatus.all) {
    return false;
  }
  if (Array.isArray(rules)) {
    return !rules.includes(String(country));
  }
  return true;
}
function isGameAllowed(identifier, enabledMap, country) {
  if (!enabledMap) {
    return true;
  }
  const whitelist = enabledMap[identifier];
  if (Array.isArray(whitelist)) {
    return whitelist.includes(String(country));
  }
  return true;
}
function filterProviders(data, disabledGamesProviders) {
  const { isBotUA } = storeToRefs(useContextStore());
  const featureFlags = getUnityConfig("featureFlags");
  if (!Array.isArray(data) || featureFlags.enableAllProviders || isBotUA.value) {
    return data;
  }
  const disabledMap = disabledGamesProviders;
  if (!disabledMap || Object.keys(disabledMap).length === 0) {
    return data;
  }
  const country = getCountryCode();
  return data.filter((item) => isProviderAllowed(item.provider, disabledMap, country));
}
function filterGames(data, disabledGamesProviders, enabledGamesConfig) {
  const { isBotUA } = storeToRefs(useContextStore());
  const featureFlags = getUnityConfig("featureFlags");
  if (!Array.isArray(data) || featureFlags.enableAllProviders || isBotUA.value) {
    return data;
  }
  const disabledMap = disabledGamesProviders;
  const enabledMap = enabledGamesConfig;
  const hasConfigs = Boolean(disabledMap && Object.keys(disabledMap).length) || Boolean(enabledMap && Object.keys(enabledMap).length);
  if (!hasConfigs) {
    return data;
  }
  const country = getCountryCode();
  return data.filter(
    (game) => isProviderAllowed(game.provider, disabledMap, country) && isGameAllowed(game.identifier, enabledMap, country)
  );
}
function matchGamesAlias(query, config) {
  if (!config?.enabled || !Array.isArray(config.aliases)) {
    return [];
  }
  const normalize = (value) => value.toLowerCase().trim().replace(/\s+/g, " ");
  const normalizedQuery = normalize(query);
  const alias = config.aliases.find((item) => item.keys?.some((key) => key && normalizedQuery.includes(normalize(key))));
  return alias?.games ?? [];
}
function isLoaded(collection, page) {
  return Boolean(collection) && (page === 1 && collection.data.length || collection.pagination.next_page === null || // @ts-expect-error -- TS18048: 'collection.pagination.next_page' is possibly 'undefined'.
  page > collection.pagination.next_page || collection.pagination.current_page >= page);
}
function processGame(game, gameKey) {
  const featureFlags = getUnityConfig("featureFlags");
  const gameCategoriesWithoutGeo = {};
  Object.entries(game.collections || {}).forEach(([key, value]) => {
    const categoryName = key.split(":")[0];
    gameCategoriesWithoutGeo[categoryName] = value;
  });
  const badges = [];
  if (gameCategoriesWithoutGeo[SlugCategoriesGames.SLUG_CATEGORY_TOP] > -1) {
    badges.push({ type: SlugCategoriesGames.SLUG_CATEGORY_TOP });
  }
  if (gameCategoriesWithoutGeo[SlugCategoriesGames.SLUG_CATEGORY_NEW] > -1) {
    badges.push({ type: SlugCategoriesGames.SLUG_CATEGORY_NEW });
  }
  if (gameCategoriesWithoutGeo[SlugCategoriesGames.SLUG_CATEGORY_BONUS_WAGERING] > -1) {
    badges.push({ type: SlugCategoriesGames.SLUG_CATEGORY_BONUS_WAGERING });
  }
  if (featureFlags.enableMysticJackpots && gameCategoriesWithoutGeo[SlugCategoriesGames.SLUG_CATEGORY_MYSTIC_JACKPOTS] > -1) {
    badges.push({ type: SlugCategoriesGames.SLUG_CATEGORY_MYSTIC_JACKPOTS });
  }
  if (gameCategoriesWithoutGeo[SlugCategoriesGames.SLUG_CATEGORY_JACKPOT] > -1) {
    badges.push({ type: SlugCategoriesGames.SLUG_CATEGORY_JACKPOT });
  }
  const [, title] = gameKey.split("/");
  return {
    ...game,
    id: title,
    name: game.title,
    slug: gameKey,
    preview: getGameImagePath(gameKey),
    has_demo_mode: hasGameDemo(game),
    badges
  };
}
function processGameForNewAPI(game) {
  const real = {};
  Object.entries(game.currencies).forEach(([keyReal, valueReal]) => {
    real[keyReal] = valueReal.id;
  });
  const mainFormatGame = {
    ...game,
    collections: game.categories.reduce((accum, currentItem) => {
      return { ...accum, [currentItem]: 1 };
    }, {}),
    real,
    ...game.currencies.FUN ? { demo: game.currencies.FUN.id } : {},
    gameSlug: game.identifier
  };
  return processGame(mainFormatGame, game.identifier);
}
function hasGameDemo(game) {
  return Boolean(game.currencies.FUN?.id) && !game.categories.includes(SlugCategoriesGames.SLUG_CATEGORY_LIVE);
}
function paramsUrlGamePage(game) {
  return {
    name: game.seo_title,
    producer: game.provider
  };
}
const getGameTemplates = (countSkeleton = 15) => {
  const games = [];
  for (let i = 1; i <= countSkeleton; i++) {
    games.push({
      id: i,
      preview: "",
      slug: "",
      name: "",
      badges: [],
      currencies: {
        // @ts-expect-error -- TS2322: Type 'number' is not assignable to type '{ id: number; jackpot: null; }'.
        id: 0
      },
      categories: [],
      title: ""
    });
  }
  return games;
};
export {
  defaultCollection,
  filterGames,
  filterProviders,
  findGameBySeoTittleAndProducer,
  getGameTemplates,
  hasGameDemo,
  isGameAllowed,
  isLoaded,
  isProviderAllowed,
  matchGamesAlias,
  paramsUrlGamePage,
  processGame,
  processGameForNewAPI
};
//# sourceMappingURL=gameHelpers.js.map
