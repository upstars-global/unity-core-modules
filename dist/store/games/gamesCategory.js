import { defineStore, storeToRefs } from "pinia";
import { ref, toRefs } from "vue";
import { filterGames, processGameForNewAPI, defaultCollection } from "../../helpers/gameHelpers.js";
import { useConfigStore } from "../configStore.js";
import { useMultilangStore } from "../multilang.js";
import { useGamesProviders } from "./gamesProviders.js";
import { useGamesCommon } from "./gamesStore.js";
const DEFAULT_COLLECTION_NAME = "default";
const useGamesCategory = defineStore("gamesCategory", () => {
  const collections = ref({});
  const { getUserGeo } = toRefs(useMultilangStore());
  const { gamesPageLimit } = storeToRefs(useConfigStore());
  const categoryGeo = (slug) => {
    const slugWithGeo = getUserGeo.value ? `${slug}:${getUserGeo.value.toLocaleLowerCase()}` : "";
    const { gamesCategories } = storeToRefs(useGamesCommon());
    const hasCategory = gamesCategories.value.find((catItem) => {
      return catItem.id === slugWithGeo;
    });
    return hasCategory ? slugWithGeo : slug;
  };
  const getCollection = (slug = DEFAULT_COLLECTION_NAME, page = 1, startPage = 0) => {
    const slugCollection = categoryGeo(slug);
    const collection = collections.value[slugCollection];
    return collection?.data.slice(startPage * gamesPageLimit.value, page * gamesPageLimit.value) || [];
  };
  const getCollectionPagination = (slug = DEFAULT_COLLECTION_NAME) => {
    return collections.value[categoryGeo(slug)]?.pagination;
  };
  const getCollectionFullData = (slug = DEFAULT_COLLECTION_NAME) => {
    return collections.value[categoryGeo(slug)];
  };
  const isLoaded = (slug, page) => {
    const collection = collections.value[slug];
    if (!collection) {
      return false;
    }
    return page === 1 && collection.data.length > 0 || collection.pagination.next_page === null || // @ts-expect-error -- TS18048: 'collection.pagination.next_page' is possibly 'undefined'.
    collection.pagination.next_page !== null && page > collection.pagination.next_page || collection.pagination.current_page >= page;
  };
  function setData(data, slug) {
    const propsGame = { ...data };
    const { disabledGamesProviders } = storeToRefs(useGamesProviders());
    const { enabledGamesConfig } = storeToRefs(useGamesCommon());
    propsGame.data = filterGames(
      // @ts-expect-error -- TS2345: Argument of type '(game: IGameItemFilter) => IGameItem' is not assignable to parameter of type '(value: IGame, index: number, array: IGame[]) => IGameItem'.
      data.data.map(processGameForNewAPI),
      disabledGamesProviders.value,
      enabledGamesConfig.value
    );
    if (!collections.value[slug]) {
      collections.value = {
        ...collections.value,
        [slug]: propsGame
      };
    } else {
      collections.value[slug].data.push(...propsGame.data);
      collections.value[slug].pagination = data.pagination;
    }
  }
  function initCollection(data) {
    if (!data) {
      return;
    }
    data.forEach((item) => {
      if (collections.value[item.slug]) {
        return;
      }
      collections.value[item.slug] = defaultCollection();
    });
  }
  return {
    collections,
    categoryGeo,
    getCollection,
    getCollectionFullData,
    getCollectionPagination,
    isLoaded,
    initCollection,
    setData
  };
});
export {
  useGamesCategory
};
//# sourceMappingURL=gamesCategory.js.map
