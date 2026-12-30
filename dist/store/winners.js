import { defineStore } from "pinia";
import { ref } from "vue";
const useWinners = defineStore("winners", () => {
  const winnersList = ref([]);
  function setWinnersList(data) {
    winnersList.value = data;
  }
  return {
    winnersList,
    setWinnersList
  };
});
export {
  useWinners
};
//# sourceMappingURL=winners.js.map
