import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadGamesJackpotsReq() {
  try {
    const { data } = await http().get("/api/games/jackpots");
    return data;
  } catch (error) {
    log.error("LOAD_GAMES_JACKPOTS_ERROR", error);
    return {};
  }
}
async function loadLastGamesReq() {
  try {
    const { data } = await http().get("/api/player/played_games");
    return data;
  } catch (error) {
    log.error("LOAD_LAST_GAMES_ERROR", error);
    return [];
  }
}
async function loadRandomGame(config) {
  try {
    const query = Object.entries(config).filter(([, value]) => value !== void 0 && value !== null).map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`).join("&");
    const { data } = await http().get(`/api/games/random${query ? `?${query}` : ""}`);
    return data;
  } catch (error) {
    log.error("LOAD_RANDOM_GAME_ERROR", error);
    return {};
  }
}
async function loadGamesCategoriesReq() {
  try {
    const { data } = await http().get("/api/games/collections");
    return data;
  } catch (error) {
    log.error("LOAD_GAMES_CATEGORIES_ERROR", error);
    return [];
  }
}
async function loadFilteredGames(config) {
  try {
    const { data } = await http().post("/api/games_filter/select", config);
    return data;
  } catch (error) {
    log.error("LOAD_FILTERED_GAMES_ERROR", error);
    return [];
  }
}
async function loadGamesCategoryReq(config) {
  try {
    const { data } = await http().post("/api/games_filter", config);
    return data;
  } catch (error) {
    log.error("LOAD_GAMES_CATEGORY_ERROR", error);
    return {};
  }
}
async function loadGamesDataByFilter(config) {
  try {
    const { data } = await http().post("/api/games_filter", config);
    return data;
  } catch (error) {
    log.error("LOAD_GAMES_DATA_BY_FILTER_ERROR", error);
    return {};
  }
}
async function loadPlayaRecommendationsReq(page, limit) {
  const { data } = await http().get(`${FE_API_PREFIX}/playa/recommendations`, { params: { page, limit } });
  return data;
}
async function loadGamesProvidersReq(filter) {
  try {
    const params = new URLSearchParams();
    filter?.category_identifiers?.forEach((identifier) => params.append("category_identifiers[]", identifier));
    if (filter?.device) {
      params.append("device", filter.device);
    }
    const query = params.toString();
    const { data } = await http().get(`/api/games/providers${query ? `?${query}` : ""}`);
    return data;
  } catch (error) {
    log.error("LOAD_GAMES_PROVIDERS_ERROR", error);
    return [];
  }
}
async function loadCategoriesFileConfigRequest() {
  try {
    const { data } = await http().get(`${FE_API_PREFIX}/config/menu-categories-games`);
    return data;
  } catch (err) {
    log.error("LOAD_CATEGORIES_PAGE_FILE_CONFIG_ERROR", err);
    throw err;
  }
}
async function fetchFavoriteGames(version) {
  try {
    const headers = { "accept-client": version };
    const { data } = await http({ headers }).get("/api/player/favorite_games");
    return data;
  } catch (err) {
    log.error("FETCH_FAVORITE_GAMES_ERROR", err);
    throw err;
  }
}
async function fetchAddFavoriteGamesCount(idGame) {
  try {
    return await http({ auth: true }).put(`/api/player/favorite_games/${idGame}`);
  } catch (err) {
    log.error("FETCH_FAVORITE_GAMES_COUNT_ERROR", err);
  }
}
async function fetchDeleteGameFromFavorites(idGame) {
  try {
    return await http({ auth: true }).delete(`/api/player/favorite_games/${idGame}`);
  } catch (err) {
    log.error("FETCH_DELETE_GAME_FROM_FAVORITES_ERROR", err);
  }
}
async function loadGameBySeoTitleReq(seoTitle, restrict = false) {
  try {
    const { data } = await http().post("/api/games_filter/select_by_seo_titles", {
      without_territorial_restrictions: restrict,
      game_seo_titles: [seoTitle]
    });
    return data;
  } catch (err) {
    log.error("LOAD_GAME_BY_SEO_TITLE_ERROR", err);
    throw err;
  }
}
async function loadGamesByIdsReq(gameIds, device) {
  try {
    const { data } = await http().post("/api/games_filter/select", {
      device,
      game_ids: gameIds
    });
    return data;
  } catch (err) {
    log.error("LOAD_GAMES_BY_IDS_ERROR", err);
    throw err;
  }
}
async function loadGameBySlugReq(slug) {
  try {
    const { data } = await http().post("/api/games_filter/select", {
      game_ids: [slug]
    });
    return data;
  } catch (err) {
    log.error("LOAD_GAME_BY_SLUG_ERROR", err);
    throw err;
  }
}
async function loadGameLaunchOptionsReq(gamePath) {
  try {
    const { data } = await http({
      headers: {
        Accept: "application/vnd.s.v2+json",
        "accept-client": "application/vnd.s.v2+json"
      }
    }).get(`/api/games/launch_options/${gamePath}`);
    return data;
  } catch (error) {
    log.error("LOAD_GAME_LAUNCH_OPTIONS_ERROR", error);
    throw error;
  }
}
export {
  fetchAddFavoriteGamesCount,
  fetchDeleteGameFromFavorites,
  fetchFavoriteGames,
  loadCategoriesFileConfigRequest,
  loadFilteredGames,
  loadGameBySeoTitleReq,
  loadGameBySlugReq,
  loadGameLaunchOptionsReq,
  loadGamesByIdsReq,
  loadGamesCategoriesReq,
  loadGamesCategoryReq,
  loadGamesDataByFilter,
  loadGamesJackpotsReq,
  loadGamesProvidersReq,
  loadLastGamesReq,
  loadPlayaRecommendationsReq,
  loadRandomGame
};
//# sourceMappingURL=games.js.map
