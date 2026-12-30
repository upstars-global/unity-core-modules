import { defineStore } from "pinia";
import { ref, computed } from "vue";
const useGamesFavorite = defineStore("gamesFavorite", () => {
  const favoritesId = ref([]);
  const gamesFavoriteFullData = ref([]);
  const gamesFavoriteID = computed(() => [...favoritesId.value].reverse());
  const getGamesFavoriteFullData = computed(() => [...gamesFavoriteFullData.value].reverse());
  function clearUserData() {
    favoritesId.value = [];
    gamesFavoriteFullData.value = [];
  }
  function setFavoritesId(ids) {
    favoritesId.value = ids;
  }
  function setGamesFavoriteFullData(games) {
    gamesFavoriteFullData.value = games;
  }
  return {
    gamesFavoriteID,
    gamesFavoriteFullData,
    favoritesId,
    getGamesFavoriteFullData,
    setFavoritesId,
    setGamesFavoriteFullData,
    clearUserData
  };
});
export {
  useGamesFavorite
};
//# sourceMappingURL=gamesFavorite.js.map
