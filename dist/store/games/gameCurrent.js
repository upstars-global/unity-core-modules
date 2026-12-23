import { defineStore } from "pinia";
import { ref } from "vue";
import { getGameImagePath } from "../../helpers/gameImage.js";
const useGameCurrent = defineStore("gameCurrent", () => {
  const currentGame = ref();
  function setToCurrentGame(gameData) {
    if (gameData?.identifier) {
      currentGame.value = {
        ...gameData,
        preview: getGameImagePath(gameData.identifier)
      };
      return gameData;
    }
    return gameData;
  }
  function clearCurrentGame() {
    currentGame.value = null;
  }
  return {
    currentGame,
    setToCurrentGame,
    clearCurrentGame
  };
});
export {
  useGameCurrent
};
//# sourceMappingURL=gameCurrent.js.map
