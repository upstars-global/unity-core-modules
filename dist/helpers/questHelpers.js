import { getUnityConfig } from "../core/registry.js";
function getQuestConfig(questSize) {
  return getUnityConfig("quest").getQuestConfig(questSize);
}
const SEPARATOR_QUEST_FRONT_IS = "--";
const PLACE_SLUG_IN_FRONT_ID = 2;
const PLACE_SIZE_QUEST_IN_FRONT_ID = 1;
function isQuest(frontId) {
  return String(frontId).includes("quest");
}
function questSlugById(frontendId = "") {
  return frontendId.split(SEPARATOR_QUEST_FRONT_IS)[PLACE_SLUG_IN_FRONT_ID];
}
function questSizeById(frontendId = "") {
  return frontendId.split(SEPARATOR_QUEST_FRONT_IS)[PLACE_SIZE_QUEST_IN_FRONT_ID];
}
function getCurrentLevelData(questSize, defaultCurrency, userBets) {
  if (!questSize && !defaultCurrency && !userBets) {
    return [];
  }
  return Object.entries(getQuestConfig(questSize).mockLevels).find(([, { bets } = {}], index, array) => {
    const [, nextItemData] = array[index + 1] || [];
    const betForNext = nextItemData?.bets?.[defaultCurrency];
    if (array.length - 1 === index) {
      return userBets >= bets[defaultCurrency];
    }
    return userBets >= bets[defaultCurrency] && userBets < betForNext;
  }) || [];
}
function findNextLevelData(questSize, currentLevelData, defaultCurrency, userBetsInTargetQuest) {
  if (!questSize && !currentLevelData && !defaultCurrency && !userBetsInTargetQuest) {
    return [];
  }
  return Object.entries(getQuestConfig(questSize).mockLevels).find(([, { bets }], index, array) => {
    const [, nextItemData] = array[index] || [];
    if (nextItemData && currentLevelData) {
      const betForNext = nextItemData?.bets?.[defaultCurrency];
      if (array.length - 1 === index) {
        return userBetsInTargetQuest >= currentLevelData.bets[defaultCurrency];
      }
      return userBetsInTargetQuest < bets[defaultCurrency] && currentLevelData.bets[defaultCurrency] <= betForNext;
    }
  }) || [];
}
export {
  findNextLevelData,
  getCurrentLevelData,
  isQuest,
  questSizeById,
  questSlugById
};
//# sourceMappingURL=questHelpers.js.map
