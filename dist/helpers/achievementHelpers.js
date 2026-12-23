function isAchievement(frontId) {
  return String(frontId).includes("achievement");
}
function containAchievIdInUserStatuses(userStatuses, itemAchievId) {
  return userStatuses.some((userStatus) => {
    return Number(userStatus.id) === itemAchievId;
  });
}
function betSunCompletedInTour(betsInTour, targetBetSum) {
  return betsInTour / targetBetSum >= 1;
}
export {
  betSunCompletedInTour,
  containAchievIdInUserStatuses,
  isAchievement
};
//# sourceMappingURL=achievementHelpers.js.map
