import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { log } from "../controllers/Logger.js";
const useJackpots = defineStore("jackpots", () => {
  const jackpotsList = ref([]);
  const jackpotsActiveList = computed(() => {
    return jackpotsList.value.filter((jackpotItem) => {
      return jackpotItem.state === "active";
    });
  });
  function updateJackpotItemInList({ data: jackpotItem }) {
    const indexJackpotInList = jackpotsList.value.findIndex((item) => {
      return item.id === jackpotItem.id;
    });
    try {
      jackpotsList.value.splice(indexJackpotInList, 1, jackpotItem);
    } catch (error) {
      log.error("UPDATE_JACKPOT_ITEM_IN_LIST_ERROR", error);
    }
  }
  function setJackpotsList(data) {
    jackpotsList.value = data;
  }
  return {
    jackpotsList,
    jackpotsActiveList,
    updateJackpotItemInList,
    setJackpotsList
  };
});
export {
  useJackpots
};
//# sourceMappingURL=jackpots.js.map
