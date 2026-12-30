import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { DEFAULT_QUEST_SIZE } from "../../consts/quest.js";
import { getUnityConfig } from "../../core/registry.js";
import { promoFilterAndSettings } from "../../helpers/promoHelpers.js";
import { getCurrentLevelData, findNextLevelData, questSlugById, questSizeById } from "../../helpers/questHelpers.js";
import { PromoType } from "../../models/enums/tournaments.js";
function promoFilterAndSettingsOneItem(item, type) {
  const [result] = promoFilterAndSettings([item], type);
  return result;
}
const useQuestStore = defineStore("questStore", () => {
  const userStatusQuest = ref({});
  const questsList = ref([]);
  const currentUserQuestsStatuses = ref([]);
  const questData = ref(null);
  const getQuestData = computed(() => {
    if (questData.value?.id) {
      return promoFilterAndSettingsOneItem(questData.value, PromoType.QUEST);
    }
    return questData.value;
  });
  const getCurrentUserBets = computed(() => {
    return Number(userStatusQuest.value?.bets || 0);
  });
  const getUserBetsInQuestById = computed(() => {
    return (id) => {
      let userStatusInQuest = null;
      if (currentUserQuestsStatuses.value.length) {
        userStatusInQuest = currentUserQuestsStatuses.value.find(({ tournament_id: tourId }) => {
          return tourId === id;
        });
      }
      return userStatusInQuest && Number(userStatusInQuest?.bets);
    };
  });
  const getCurrentLevelPoint = computed(() => {
    if (!getQuestData.value) {
      return [];
    }
    const defaultCurrency = getQuestData.value?.currency;
    const questSize = getQuestData.value.questSize;
    const userBets = getCurrentUserBets.value;
    return getCurrentLevelData(questSize, defaultCurrency, userBets);
  });
  const getListQuestsLevelPoint = computed(() => {
    const result = {};
    if (getQuestsList.value) {
      getQuestsList.value.forEach((questItem) => {
        if (!questItem) {
          return;
        }
        const userBets = getUserBetsInQuestById.value(questItem.id);
        const defaultCurrency = questItem?.currency;
        const questSize = questItem.questSize;
        result[questItem.id] = getCurrentLevelData(questSize, defaultCurrency, userBets);
      });
    }
    return result;
  });
  const getNextLevelPoint = computed(() => {
    if (!getQuestData.value) {
      return [];
    }
    const defaultCurrency = getQuestData.value?.currency;
    const [, currentLevelData] = getCurrentLevelPoint.value;
    const questSize = getQuestData.value.questSize;
    return findNextLevelData(questSize, currentLevelData, defaultCurrency, getCurrentUserBets.value);
  });
  function getNextLevelPointByIdQuest(id) {
    let quest = null;
    if (questsList.value) {
      quest = questsList.value.find(({ id: questId }) => {
        return questId === id;
      });
    }
    if (!quest) {
      return [];
    }
    const defaultCurrency = quest?.currency;
    const currentLevelData = getListQuestsLevelPoint.value[id]?.[1];
    const userBetsInTargetQuest = getUserBetsInQuestById.value(id);
    return findNextLevelData(quest.questSize, currentLevelData, defaultCurrency, userBetsInTargetQuest);
  }
  const getCountLevelsCurrentQuest = computed(() => {
    const questSize = getQuestData.value?.questSize;
    return questSize && Object.entries(getUnityConfig("quest").getQuestConfig(questSize).mockLevels).length;
  });
  const getQuestsList = computed(() => {
    return promoFilterAndSettings(questsList.value, PromoType.QUEST);
  });
  function getQuestById(targetId) {
    return getQuestsList.value.find(({ id }) => {
      return id === targetId;
    });
  }
  function getPointsInQuestById(id) {
    const quest = getQuestById(id);
    if (quest) {
      return Object.entries(getUnityConfig("quest").getQuestConfig(quest?.questSize).mockLevels);
    }
    return [];
  }
  function clearQuestUserData() {
    userStatusQuest.value = {};
    currentUserQuestsStatuses.value = [];
  }
  function setNewStatusesUserQuest(newData) {
    if (currentUserQuestsStatuses.value) {
      const newState = [
        ...currentUserQuestsStatuses.value.filter(({ tournament_id: questId }) => {
          return !newData.some(({ tournament_id: newID }) => {
            return newID === questId;
          });
        }),
        ...newData
      ];
      currentUserQuestsStatuses.value = newState;
    }
  }
  function setQuestsList(newList = []) {
    questsList.value = [
      ...questsList.value.filter(({ id }) => {
        return !newList.some(({ id: newID }) => {
          return newID === id;
        });
      }),
      ...newList
    ].map((quest) => {
      return {
        ...quest,
        questSize: questSizeById(quest.frontend_identifier) || DEFAULT_QUEST_SIZE,
        questSlug: questSlugById(quest.frontend_identifier)
      };
    });
  }
  function setCurrentQuestFromList(slug, priorityId) {
    questData.value = questsList.value.find(({ frontend_identifier: frontId, group_ids }) => {
      return frontId.includes(slug) && (!priorityId || group_ids.includes(priorityId));
    }) || {};
  }
  function updateStatusInQuest(promoList) {
    const quest = getQuestData.value;
    if (!quest) {
      return;
    }
    promoList.forEach((promoData) => {
      if (quest.id === promoData.tournament_id) {
        setNewStatusesUserQuest([promoData]);
      }
    });
  }
  return {
    getQuestData,
    getCurrentUserBets,
    getUserBetsInQuestById,
    getCurrentLevelPoint,
    getListQuestsLevelPoint,
    getNextLevelPoint,
    getNextLevelPointByIdQuest,
    getCountLevelsCurrentQuest,
    getQuestsList,
    getPointsInQuestById,
    clearQuestUserData,
    setCurrentQuestFromList,
    updateStatusInQuest,
    setQuestsList,
    setNewStatusesUserQuest
  };
});
export {
  useQuestStore
};
//# sourceMappingURL=questStore.js.map
