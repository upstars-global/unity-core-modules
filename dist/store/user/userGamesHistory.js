import { defineStore } from "pinia";
import { ref } from "vue";
const userGamesHistory = defineStore(
  "userGamesHistory",
  () => {
    const gamesHistory = ref([]);
    function setGamesHistory(history) {
      gamesHistory.value = history;
    }
    return {
      gamesHistory,
      setGamesHistory
    };
  }
);
export {
  userGamesHistory
};
//# sourceMappingURL=userGamesHistory.js.map
