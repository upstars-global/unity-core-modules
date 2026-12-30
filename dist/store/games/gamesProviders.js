import { defineStore, storeToRefs } from "pinia";
import { ref } from "vue";
import { getUnityConfig } from "../../core/registry.js";
import { processGameForNewAPI, filterGames } from "../../helpers/gameHelpers.js";
import { useConfigStore } from "../configStore.js";
import { useGamesCommon } from "./gamesStore.js";
const useGamesProviders = defineStore("gamesProviders", () => {
  const gamesProviders = ref([]);
  const disabledGamesProviders = ref({});
  const collections = ref({});
  const gamesProvidersCollectionData = ref({});
  const { gamesPageLimit } = storeToRefs(useConfigStore());
  function getCollection(slug, page = 1, startPage = 0) {
    return collections.value[slug]?.data.slice(startPage * gamesPageLimit.value, page * gamesPageLimit.value) || [];
  }
  function getProviderBySlug(slug) {
    const sanitizedSlug = slug === getUnityConfig("games").specialProviderName ? "bgaming" : slug;
    return gamesProviders.value.find((providerObj) => providerObj.slug === sanitizedSlug);
  }
  function getGameCategoryOrProviderByUrl(searchUrl) {
    const url = searchUrl[searchUrl.length - 1] === "/" ? searchUrl.slice(0, -1) : searchUrl;
    const { getGamesCategories } = storeToRefs(useGamesCommon());
    return [...getGamesCategories.value, ...gamesProviders.value].find((obj) => {
      return obj.url === url;
    });
  }
  function setAllProviders(providers) {
    gamesProviders.value = providers;
    for (const item of providers) {
      gamesProvidersCollectionData.value[item.id] = item;
    }
  }
  function setDisabledGamesProviders(data) {
    disabledGamesProviders.value = data;
  }
  function setData(data, slug) {
    const propsGame = { ...data };
    const { enabledGamesConfig } = storeToRefs(useGamesCommon());
    propsGame.data = data.data.map(processGameForNewAPI);
    const collectionData = collections.value[slug]?.data || [];
    collections.value = {
      ...collections.value,
      [slug]: {
        data: filterGames(
          [...collectionData, ...propsGame.data],
          disabledGamesProviders.value,
          enabledGamesConfig.value
        ),
        pagination: data.pagination
      }
    };
  }
  function setCollections(data) {
    collections.value = data;
  }
  return {
    gamesProviders,
    disabledGamesProviders,
    collections,
    setCollections,
    getCollection,
    getGameCategoryOrProviderByUrl,
    getProviderBySlug,
    setAllProviders,
    setData,
    gamesProvidersCollectionData,
    setDisabledGamesProviders
  };
});
export {
  useGamesProviders
};
//# sourceMappingURL=gamesProviders.js.map
