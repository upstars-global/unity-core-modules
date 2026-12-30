import { defineStore, storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { getUnityConfig } from "../../core/registry.js";
import { currencyView } from "../../helpers/currencyHelper.js";
import { processGame, filterGames, findGameBySeoTittleAndProducer } from "../../helpers/gameHelpers.js";
import { useConfigStore } from "../configStore.js";
import { useUserInfo } from "../user/userInfo.js";
const useGamesCommon = defineStore("gamesCommon", () => {
  const gamesDataCached = ref({});
  const games = ref([]);
  const gamesCategories = ref([]);
  const categoryNavIsActive = ref(0);
  const gameLimits = ref({});
  const recentGames = ref({});
  const gamesJackpots = ref({});
  const userInfoStore = useUserInfo();
  const { getUserCurrency } = storeToRefs(userInfoStore);
  const getGamesCategories = computed(() => gamesCategories.value);
  const menuGameCategories = ref({});
  const defaultMenuGameCategories = ref(getUnityConfig("games").defaultMenuCategories);
  const enabledGamesConfig = ref({});
  const { disabledGamesProviders } = storeToRefs(useConfigStore());
  const getRecentGames = computed(() => {
    let tempGames = [];
    for (const [id, game] of Object.entries(recentGames.value)) {
      tempGames.push(processGame(game, id));
    }
    tempGames = filterGames(
      tempGames,
      disabledGamesProviders.value,
      enabledGamesConfig.value
    );
    return tempGames.sort(({ last_activity_at: lastActivityItem }, { last_activity_at: lastActivityNextItem }) => {
      return new Date(lastActivityNextItem).getTime() - new Date(lastActivityItem).getTime();
    });
  });
  function setDefaultOptions(options) {
    defaultMenuGameCategories.value = options.defaultMenuGameCategories;
  }
  function getGameCategoryNameBySlug(slug) {
    const category = gamesCategories.value.find((categoryObj) => {
      return categoryObj.slug === slug;
    });
    return category ? category.name : "";
  }
  function setMenuGameCategories(categories) {
    menuGameCategories.value = categories;
  }
  const getGamesJackpots = computed(() => {
    const userCurrency = getUserCurrency.value;
    return gamesJackpots.value[userCurrency] || {};
  });
  const getJackpotTotalByCurrency = computed(() => {
    const userCurrency = getUserCurrency.value;
    const gamesJackpotsVal = getGamesJackpots.value;
    const totalJackpot = Object.values(gamesJackpotsVal).reduce((prevValue, currentValue) => {
      return prevValue + currentValue;
    }, 0);
    return currencyView(totalJackpot, userCurrency, null, userInfoStore.getSubunitsToUnitsByCode(), 2);
  });
  function setGameToCache(game) {
    gamesDataCached.value[game.identifier] = game;
  }
  function getGameFromCache({ seoTitle, identifier, producer }) {
    if (identifier) {
      return gamesDataCached.value[identifier];
    }
    if (seoTitle) {
      return findGameBySeoTittleAndProducer(Object.values(gamesDataCached.value), { seoTitle, producer });
    }
  }
  function clearRecentGames() {
    recentGames.value = {};
  }
  function setEnableGamesConfig(list) {
    enabledGamesConfig.value = list;
  }
  function setGamesJackpots(jackpots) {
    gamesJackpots.value = jackpots;
  }
  function setRecentGames(gamesList) {
    recentGames.value = gamesList;
  }
  function setGamesCategories(categories) {
    gamesCategories.value = categories;
  }
  return {
    gamesDataCached,
    games,
    gamesCategories,
    menuGameCategories,
    defaultMenuGameCategories,
    categoryNavIsActive,
    gameLimits,
    recentGames,
    gamesJackpots,
    getGamesCategories,
    getRecentGames,
    getGameCategoryNameBySlug,
    getGamesJackpots,
    getJackpotTotalByCurrency,
    enabledGamesConfig,
    setDefaultOptions,
    setMenuGameCategories,
    setGameToCache,
    getGameFromCache,
    clearRecentGames,
    setEnableGamesConfig,
    setGamesJackpots,
    setGamesCategories,
    setRecentGames
  };
});
export {
  useGamesCommon
};
//# sourceMappingURL=gamesStore.js.map
