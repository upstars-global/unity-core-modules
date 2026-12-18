import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { getUnityConfig } from "../../core/registry.js";
const getIndex = (id) => {
  if (!id) {
    return;
  }
  const [, stringIndex] = id.split("_");
  return Number(stringIndex);
};
const useLevelsStore = defineStore("levelsStore", () => {
  const levels = ref([]);
  const groups = ref([]);
  const getLevelsData = computed(() => {
    return levels.value.filter((item) => {
      return item.status;
    }).sort((current, next) => {
      const currentIndex = getIndex(current.id);
      const nextIndex = getIndex(next.id);
      if (currentIndex !== void 0 && nextIndex !== void 0) {
        return currentIndex > nextIndex ? 1 : -1;
      }
      return 0;
    });
  });
  const getLevels = computed(() => {
    return levels.value;
  });
  function getLevelsById(id) {
    return levels.value.find((el) => {
      return el.id === id;
    }) || {};
  }
  function getLevelImageById(level) {
    const item = getLevelsData.value.find((el) => {
      return el.id === level.id;
    });
    return item?.image ?? "";
  }
  function setLevelsData(data) {
    const levelsList = [];
    const groupsList = [];
    const { mapLevelItem } = getUnityConfig("levels");
    for (const item of data) {
      if (item.status) {
        levelsList.push(mapLevelItem(item));
      } else {
        groupsList.push(item);
      }
    }
    levels.value = levelsList;
    groups.value = groupsList;
  }
  return {
    levels,
    groups,
    getLevelsData,
    getLevels,
    getLevelsById,
    getLevelImageById,
    setLevelsData
  };
});
export {
  useLevelsStore
};
//# sourceMappingURL=levelsStore.js.map
