import { storeToRefs } from "pinia";
import { log } from "../../../controllers/Logger.js";
import { filterGames, processGameForNewAPI, matchGamesAlias } from "../../../helpers/gameHelpers.js";
import { useGamesProviders } from "../../../store/games/gamesProviders.js";
import { useGamesCommon } from "../../../store/games/gamesStore.js";
import { useRootStore } from "../../../store/root.js";
import { http } from "../http.js";
import { loadGamesAliasesConfigReq } from "./configs.js";
import { loadGamesByIdsReq } from "./games.js";
let gamesAliasesConfigRequest = void 0;
function getGamesAliasesConfig() {
  if (!gamesAliasesConfigRequest) {
    gamesAliasesConfigRequest = loadGamesAliasesConfigReq();
  }
  return gamesAliasesConfigRequest;
}
async function loadAliasGames(searchString, device, disabledGamesProviders, enabledGamesConfig) {
  const config = await getGamesAliasesConfig();
  const gameIds = matchGamesAlias(searchString, config);
  if (!gameIds.length) {
    return [];
  }
  const games = Object.values(await loadGamesByIdsReq(gameIds, device));
  return filterGames(games.map(processGameForNewAPI), disabledGamesProviders, enabledGamesConfig);
}
async function loadFoundGames(searchString) {
  try {
    const { isMobile } = useRootStore();
    const { disabledGamesProviders } = storeToRefs(useGamesProviders());
    const { enabledGamesConfig } = storeToRefs(useGamesCommon());
    const device = isMobile ? "mobile" : "desktop";
    const { data } = await http().post("/api/games_filter", {
      device,
      filter: {
        title: searchString
      }
    });
    const foundGames = filterGames(
      data.data.map(processGameForNewAPI),
      disabledGamesProviders.value,
      enabledGamesConfig.value
    );
    if (foundGames.length > 0) {
      return foundGames;
    }
    return await loadAliasGames(searchString, device, disabledGamesProviders.value, enabledGamesConfig.value);
  } catch (err) {
    log.error("LOAD_FOUND_GAMES_ERROR", err);
    return [];
  }
}
export {
  loadFoundGames
};
//# sourceMappingURL=gamesSearch.js.map
