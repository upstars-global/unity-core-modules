import { storeToRefs, getActivePinia } from "pinia";
import { log } from "../controllers/Logger.js";
import { trackSmarticoAction } from "../controllers/Smartico.js";
import { filterGames, defaultCollection, isLoaded, processGame, findGameBySeoTittleAndProducer, filterProviders } from "../helpers/gameHelpers.js";
import { isExistData } from "../helpers/isExistData.js";
import { SlugCategoriesGames } from "../models/enums/gamesConsts.js";
import { useConfigStore } from "../store/configStore.js";
import { useGamesCategory } from "../store/games/gamesCategory.js";
import { useGamesFavorite } from "../store/games/gamesFavorite.js";
import { useGamesProviders } from "../store/games/gamesProviders.js";
import { useGamesCommon } from "../store/games/gamesStore.js";
import { useJackpots } from "../store/jackpots.js";
import { useRootStore } from "../store/root.js";
import { AcceptsGamesVariants } from "./api/DTO/gamesDTO.js";
import { loadEnabledGamesConfigReq } from "./api/requests/configs.js";
import { fetchAddFavoriteGamesCount, fetchDeleteGameFromFavorites, loadRandomGame, loadCategoriesFileConfigRequest, loadGamesDataByFilter, fetchFavoriteGames, loadGameBySeoTitleReq, loadGameBySlugReq, loadGameLaunchOptionsReq, loadGamesCategoriesReq, loadGamesCategoryReq, loadGamesJackpotsReq, loadGamesProvidersReq, loadLastGamesReq, loadFilteredGames } from "./api/requests/games.js";
function getMenuCategoriesBySlug(slug) {
  const jackpotsStore = useJackpots();
  const gamesStore = useGamesCommon();
  return (gamesStore.menuGameCategories[slug] || gamesStore.defaultMenuGameCategories[slug]).filter((menuSlug) => (
    // @ts-expect-error -- TS2339: Property 'isTurnOnJPMystic' does not exist on type 'Store<"jackpots", Pick<{ jackpotsList: Ref<{ id: number; name: string; allowed_currencies: string[]; currency: Currencies; external_id: string; games: string[]; identifier: string;
    menuSlug === SlugCategoriesGames.SLUG_CATEGORY_MYSTIC_JACKPOTS ? jackpotsStore.isTurnOnJPMystic : true
  ));
}
async function loadCategoriesFileConfig() {
  const gamesStore = useGamesCommon();
  if (Object.keys(gamesStore.menuGameCategories).length > 0) {
    return gamesStore.menuGameCategories;
  }
  const data = await loadCategoriesFileConfigRequest();
  if (data) {
    gamesStore.setMenuGameCategories(data);
  }
}
async function loadEnableGamesConfig() {
  const gamesStore = useGamesCommon();
  const data = await loadEnabledGamesConfigReq();
  if (data) {
    gamesStore.setEnableGamesConfig(data);
  }
}
async function loadGamesJackpots(currency) {
  try {
    const gamesStore = useGamesCommon();
    const jackpots = await loadGamesJackpotsReq();
    const toStore = currency ? { [currency]: jackpots[currency] ?? {} } : jackpots;
    gamesStore.setGamesJackpots(toStore);
  } catch (error) {
    log.error("Error loading games jackpots", error);
  }
}
async function loadLastGames() {
  try {
    const lastGamesList = await loadLastGamesReq();
    if (!lastGamesList.length) {
      return;
    }
    const gamesMap = {};
    const game_ids = [];
    lastGamesList.forEach((game) => {
      gamesMap[game.identifier] = game;
      game_ids.push(game.identifier);
    });
    const { isMobile } = storeToRefs(useRootStore());
    const requestConfig = {
      game_ids,
      device: isMobile.value ? "mobile" : "desktop"
    };
    const recentGamesResponse = await loadFilteredGames(requestConfig);
    const recentGames = {};
    for (const gameIdentifier in recentGamesResponse) {
      if (recentGamesResponse[gameIdentifier]) {
        recentGames[gameIdentifier] = {
          ...gamesMap[gameIdentifier] || {},
          ...recentGamesResponse[gameIdentifier]
        };
      }
    }
    const gamesStore = useGamesCommon();
    gamesStore.setRecentGames(recentGames);
    log.info("RECENT_GAMES_LOADED", recentGames);
  } catch (error) {
    log.error("LOAD_LAST_GAMES", error);
  }
}
async function loadGamesCategories() {
  try {
    const gamesStore = useGamesCommon();
    const { gamesCategories } = storeToRefs(gamesStore);
    if (isExistData(gamesCategories.value)) {
      return;
    }
    const data = await loadGamesCategoriesReq();
    const gamesCategoriesMap = data.map((category) => {
      return {
        ...category,
        provider: category.id,
        slug: category.id,
        url: `/games/${category.id}`,
        name: category.title
      };
    });
    gamesStore.setGamesCategories(gamesCategoriesMap);
  } catch (error) {
    log.error("LOAD_GAMES_CATEGORIES", error);
  }
}
async function loadData({ slug, page = 1 }) {
  const gamesProvidersStore = useGamesProviders();
  const { collections } = storeToRefs(gamesProvidersStore);
  const isLoadedData = isLoaded(collections.value[slug], page);
  const { isMobile } = storeToRefs(useRootStore());
  const { gamesPageLimit } = storeToRefs(useConfigStore());
  if (isLoadedData) {
    return collections.value[slug];
  }
  try {
    const data = await loadGamesDataByFilter({
      device: isMobile.value ? "mobile" : "desktop",
      filter: {
        providers: [slug]
      },
      page,
      page_size: gamesPageLimit.value
    });
    gamesProvidersStore.setData(data, slug);
    return data;
  } catch (err) {
    log.error("LOAD_GAMES_CATEGORY_ERROR", err);
    throw err;
  }
}
function initCollection(data) {
  if (!data) {
    return;
  }
  const gamesProvidersStore = useGamesProviders();
  const { collections } = storeToRefs(gamesProvidersStore);
  const combineCollections = {};
  data.forEach((item) => {
    if (collections.value[item.slug]) {
      return;
    }
    combineCollections[item.slug] = defaultCollection();
  });
  gamesProvidersStore.setCollections({
    ...combineCollections,
    ...collections.value
  });
}
async function loadGamesProviders() {
  try {
    const gamesProvidersStore = useGamesProviders();
    const { disabledGamesProviders } = storeToRefs(gamesProvidersStore);
    const providers = await loadGamesProvidersReq();
    let data = providers.map((provider) => {
      return {
        ...provider,
        provider: provider.id,
        slug: provider.id,
        url: `/producers/${provider.id}`,
        name: provider.title
      };
    });
    data = filterProviders(data, disabledGamesProviders.value);
    gamesProvidersStore.setAllProviders(data);
    initCollection(data);
    return data;
  } catch (err) {
    log.error("LOAD_GAMES_PROVIDERS_ERROR", err);
    throw err;
  }
}
async function loadFavoriteGames() {
  try {
    const gamesFavoriteStore = useGamesFavorite();
    const { disabledGamesProviders } = storeToRefs(useGamesProviders());
    const { enabledGamesConfig } = storeToRefs(useGamesCommon());
    const [
      gamesFullData,
      gamesID
    ] = await Promise.all([
      fetchFavoriteGames(AcceptsGamesVariants.fullData),
      fetchFavoriteGames(AcceptsGamesVariants.onlyID)
    ]);
    const processedGames = gamesFullData.map((game) => processGame(game, game.identifier));
    const filteredGames = filterGames(
      processedGames,
      disabledGamesProviders.value,
      enabledGamesConfig.value
    );
    gamesFavoriteStore.setFavoritesId(gamesID);
    gamesFavoriteStore.setGamesFavoriteFullData(filteredGames);
  } catch (err) {
    log.error("LOAD_FAVORITE_GAMES_ERROR", err);
    throw err;
  }
}
async function addGameToFavorites(idGame) {
  await fetchAddFavoriteGamesCount(idGame);
  await loadFavoriteGames();
  trackSmarticoAction("GAME_ADDED_TO_FAVORITES", { game_id: idGame });
}
async function deleteGameFromFavorites(idGame) {
  await fetchDeleteGameFromFavorites(idGame);
  const gamesFavoriteStore = useGamesFavorite();
  const { favoritesId, gamesFavoriteFullData } = storeToRefs(gamesFavoriteStore);
  const filteredFavoritesId = favoritesId.value.filter((idFavorite) => idFavorite !== idGame);
  const filteredGamesFavoriteFullData = gamesFavoriteFullData.value.filter((gameFavorite) => {
    return !Object.values(gameFavorite.currencies).some(({ id }) => id === idGame);
  });
  gamesFavoriteStore.setFavoritesId(filteredFavoritesId);
  gamesFavoriteStore.setGamesFavoriteFullData(filteredGamesFavoriteFullData);
  trackSmarticoAction("GAME_REMOVED_FROM_FAVORITES", { game_id: idGame });
}
async function loadGameCurrentStore() {
  const pinia = getActivePinia();
  const { useGameCurrent } = await import("../store/games/gameCurrent.js");
  return useGameCurrent(pinia);
}
async function loadGameBySeoTitle(seoTitle, producer, restrict = false) {
  const { setGameToCache, getGameFromCache } = useGamesCommon();
  const { setToCurrentGame } = await loadGameCurrentStore();
  const gameFromCache = getGameFromCache({ seoTitle, producer });
  if (gameFromCache) {
    return setToCurrentGame(gameFromCache);
  }
  try {
    const data = await loadGameBySeoTitleReq(seoTitle, restrict);
    const dataToArray = Object.values(data);
    const gameData = findGameBySeoTittleAndProducer(dataToArray, { seoTitle, producer }) || dataToArray[0];
    if (gameData) {
      setGameToCache(gameData);
      return setToCurrentGame(gameData);
    }
  } catch (err) {
    log.error("LOAD_GAME_BY_SEO_TITLE", err);
    throw err;
  }
}
async function loadGameBySlug(slug) {
  const { setGameToCache, getGameFromCache } = useGamesCommon();
  const { setToCurrentGame } = await loadGameCurrentStore();
  const gameInCache = getGameFromCache({ identifier: slug });
  if (gameInCache) {
    return setToCurrentGame(gameInCache);
  }
  try {
    const data = await loadGameBySlugReq(slug);
    const gameData = Object.values(data)[0];
    if (gameData) {
      setGameToCache(gameData);
      return setToCurrentGame(gameData);
    }
  } catch (err) {
    log.error("LOAD_GAME_BY_SLUG", err);
    throw err;
  }
}
async function loadGamesCategory(slug, page = 1) {
  const gamesCategoryStore = useGamesCategory();
  const { collections } = storeToRefs(gamesCategoryStore);
  const { gamesPageLimit } = storeToRefs(useConfigStore());
  const slugCollection = gamesCategoryStore.categoryGeo(slug);
  const loaded = gamesCategoryStore.isLoaded(slugCollection, page);
  if (loaded) {
    return collections.value[slugCollection];
  }
  try {
    const { isMobile } = storeToRefs(useRootStore());
    const device = isMobile.value ? "mobile" : "desktop";
    const reqConfig = {
      device,
      // @ts-expect-error -- TS2740: Type '{ categories: { identifiers: string[]; strategy: string; }; }' is missing the following properties from type 'IFilter': currencies, providers, volatility_rating, lines, and 4 more.
      filter: {
        categories: {
          identifiers: [slugCollection],
          strategy: "OR"
        }
      },
      page,
      page_size: gamesPageLimit.value
    };
    const data = await loadGamesCategoryReq(reqConfig);
    const collectionData = data.data;
    if (!Array.isArray(collectionData)) {
      return;
    }
    gamesCategoryStore.setData(data, slugCollection);
  } catch (err) {
    log.error("LOAD_GAMES_CATEGORY_BY_SLUG_ERROR", err);
  }
}
let randomGameCounter = 0;
async function getRandomGame(category) {
  const randomGame = await loadRandomGame({ identifier: category });
  const { disabledGamesProviders } = storeToRefs(useGamesProviders());
  const { enabledGamesConfig } = storeToRefs(useGamesCommon());
  randomGameCounter++;
  const isValidRandomGame = filterGames(
    [randomGame],
    disabledGamesProviders.value,
    enabledGamesConfig.value
  )?.length;
  if (isValidRandomGame) {
    randomGameCounter = 0;
    return randomGame;
  }
  if (randomGameCounter <= 10) {
    return getRandomGame(category);
  }
  if (randomGameCounter > 10) {
    log.error("LOAD_RANDOM_GAME_ERROR", "Repeated 10 times, didn`t find an acceptable random game");
  }
  randomGameCounter = 0;
}
async function loadGameLaunchUrl(gamePath) {
  const data = await loadGameLaunchOptionsReq(gamePath);
  return data.launch_url;
}
export {
  addGameToFavorites,
  deleteGameFromFavorites,
  getMenuCategoriesBySlug,
  getRandomGame,
  initCollection,
  loadCategoriesFileConfig,
  loadData,
  loadEnableGamesConfig,
  loadFavoriteGames,
  loadGameBySeoTitle,
  loadGameBySlug,
  loadGameLaunchUrl,
  loadGamesCategories,
  loadGamesCategory,
  loadGamesJackpots,
  loadGamesProviders,
  loadLastGames
};
//# sourceMappingURL=games.js.map
