import { defineStore } from "pinia";
import { ref, computed } from "vue";
const useJackpotWinners = defineStore("winnersJackpot", () => {
  const winnersData = ref([]);
  const biggestWinnersData = ref([]);
  const sortBiggestWinnersList = computed(() => {
    biggestWinnersData.value = winnersData.value.slice();
    return biggestWinnersData.value.sort((a, b) => b.amount_cents - a.amount_cents);
  });
  const sortLatestWinnersList = computed(() => {
    return winnersData.value;
  });
  function setWinnersData(data) {
    winnersData.value = data;
  }
  return {
    sortBiggestWinnersList,
    sortLatestWinnersList,
    setWinnersData
  };
});
export {
  useJackpotWinners
};
//# sourceMappingURL=winnersJackpot.js.map
