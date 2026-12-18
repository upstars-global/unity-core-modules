import { log } from "../controllers/Logger.js";
import { filterGames, processGameForNewAPI } from "../helpers/gameHelpers.js";
import { useGamesCategory } from "../store/games/gamesCategory.js";
import { useGamesProviders } from "../store/games/gamesProviders.js";
import { useGamesCommon } from "../store/games/gamesStore.js";
import { useRootStore } from "../store/root.js";
import { loadGamesDataByFilter, loadPlayaRecommendationsReq, loadGamesByIdsReq } from "./api/requests/games.js";
function getDevice() {
  return useRootStore().isMobile ? "mobile" : "desktop";
}
function catalogueCards(games) {
  return filterGames(
    games.map(processGameForNewAPI),
    useGamesProviders().disabledGamesProviders,
    useGamesCommon().enabledGamesConfig
  );
}
async function loadPlayaCards(gameIds) {
  if (!gameIds.length) {
    return [];
  }
  const cards = await loadGamesByIdsReq(gameIds, getDevice());
  const games = gameIds.flatMap((id) => {
    const game = cards[id];
    return game?.identifier && game.is_geo_available !== false ? [game] : [];
  });
  return catalogueCards(games);
}
async function loadPlayaPage(page, limit) {
  try {
    const { gameIds, pagination } = await loadPlayaRecommendationsReq(page, limit);
    return {
      games: await loadPlayaCards(gameIds),
      nextPage: pagination.page * pagination.limit < pagination.total ? pagination.page + 1 : null
    };
  } catch (error) {
    log.error("LOAD_PLAYA_TOP_ERROR", error);
  }
}
async function loadPlayaFallbackPage(slug, page, limit) {
  try {
    const { data, pagination } = await loadGamesDataByFilter({
      device: getDevice(),
      filter: { categories: { identifiers: [useGamesCategory().categoryGeo(slug)], strategy: "OR" } },
      page,
      page_size: limit
    });
    if (Array.isArray(data)) {
      return { games: catalogueCards(data), nextPage: pagination?.next_page ?? null };
    }
  } catch (error) {
    log.error("LOAD_PLAYA_TOP_CATALOGUE_ERROR", error);
  }
}
export {
  loadPlayaFallbackPage,
  loadPlayaPage
};
//# sourceMappingURL=playa.js.map
