import { defineStore, storeToRefs } from "pinia";
import { computed } from "vue";
import "../../helpers/dayjs.js";
import { useCMS } from "../CMS.js";
import { useUserInfo } from "./userInfo.js";
import { useUserStatuses } from "./userStatuses.js";
import dayjs from "dayjs";
const DATE_FORMAT = "DD/MM/YYYY";
const GROUP_DATE_PREFIX = "streak_";
var StreakWidgetState = /* @__PURE__ */ ((StreakWidgetState2) => {
  StreakWidgetState2[StreakWidgetState2["FirstDay"] = 1] = "FirstDay";
  StreakWidgetState2[StreakWidgetState2["Broken"] = 2] = "Broken";
  StreakWidgetState2[StreakWidgetState2["InProgress"] = 3] = "InProgress";
  StreakWidgetState2[StreakWidgetState2["Completed"] = 4] = "Completed";
  StreakWidgetState2[StreakWidgetState2["Lost"] = 5] = "Lost";
  StreakWidgetState2[StreakWidgetState2["Claimed"] = 6] = "Claimed";
  StreakWidgetState2[StreakWidgetState2["Guest"] = 7] = "Guest";
  return StreakWidgetState2;
})(StreakWidgetState || {});
function parseGroupDate(group) {
  return dayjs.utc(group.replace(GROUP_DATE_PREFIX, ""), DATE_FORMAT);
}
const useStreakRewards = defineStore("streakRewards", () => {
  const userStatusesStore = useUserStatuses();
  const cmsStore = useCMS();
  const { getIsLogged } = storeToRefs(useUserInfo());
  const now = computed(() => dayjs().utc());
  const streaksConfig = computed(() => {
    return cmsStore.currentStaticPage?.json?.streaks || null;
  });
  const userGroupNames = computed(() => {
    return userStatusesStore.getUserStatuses.map((status) => String(status.name));
  });
  const sortedStreaks = computed(() => {
    if (!streaksConfig.value) {
      return [];
    }
    return Object.entries(streaksConfig.value).map(([winnerGroup2, dayGroups]) => {
      const dates = dayGroups.map(parseGroupDate);
      const startDate = dates[0];
      const endDate = dates[dates.length - 1];
      return { winnerGroup: winnerGroup2, dayGroups, startDate, endDate };
    }).filter((streak) => Boolean(streak.startDate && streak.endDate)).sort((a, b) => a.startDate.diff(b.startDate));
  });
  const activeStreak = computed(() => {
    const streaks = sortedStreaks.value;
    if (!streaks.length) {
      return null;
    }
    const startedStreaks = streaks.filter((streak) => !now.value.isBefore(streak.startDate, "day"));
    return startedStreaks.length ? startedStreaks[startedStreaks.length - 1] ?? null : streaks[0] ?? null;
  });
  const nextStreak = computed(() => {
    const active = activeStreak.value;
    if (!active) {
      return sortedStreaks.value[0] ?? null;
    }
    const activeIndex = sortedStreaks.value.indexOf(active);
    return sortedStreaks.value[activeIndex + 1] ?? null;
  });
  const winnerGroup = computed(() => {
    return activeStreak.value?.winnerGroup ?? null;
  });
  const daysDetails = computed(() => {
    const streak = activeStreak.value;
    if (!streak) {
      return [];
    }
    return streak.dayGroups.map((group, index) => {
      const date = parseGroupDate(group);
      const isCompleted = userGroupNames.value.includes(group);
      return {
        dayNumber: index + 1,
        date: date.format(DATE_FORMAT),
        isToday: now.value.isSame(date, "day"),
        isCompleted,
        isMissed: now.value.isAfter(date, "day") && !isCompleted,
        isFuture: now.value.isBefore(date, "day")
      };
    });
  });
  const completedDaysCount = computed(() => {
    return daysDetails.value.filter((day) => day.isCompleted).length;
  });
  const allDaysCompleted = computed(() => {
    return daysDetails.value.length > 0 && completedDaysCount.value === daysDetails.value.length;
  });
  const currentDayNumber = computed(() => {
    return daysDetails.value.find((day) => day.isToday)?.dayNumber ?? 1;
  });
  const hasClaimedReward = computed(() => {
    return Boolean(winnerGroup.value) && userGroupNames.value.includes(winnerGroup.value);
  });
  const isStreakOver = computed(() => {
    const streak = activeStreak.value;
    if (!streak) {
      return false;
    }
    return now.value.isAfter(streak.endDate, "day");
  });
  const showDays = computed(() => {
    return getIsLogged.value && Boolean(activeStreak.value) && !isStreakOver.value;
  });
  const showTimer = computed(() => {
    const pendingRewardClaim = allDaysCompleted.value && !hasClaimedReward.value;
    return getIsLogged.value && isStreakOver.value && Boolean(nextStreak.value) && !pendingRewardClaim;
  });
  const widgetState = computed(() => {
    if (!getIsLogged.value) {
      return 7;
    }
    const streak = activeStreak.value;
    if (!streak) {
      return 1;
    }
    if (hasClaimedReward.value) {
      return 6;
    }
    if (allDaysCompleted.value) {
      return 4;
    }
    const isLastDay = now.value.isSame(streak.endDate, "day");
    const hasMissedAny = daysDetails.value.some((day) => day.isMissed);
    if (isStreakOver.value || isLastDay && hasMissedAny) {
      return 5;
    }
    if (hasMissedAny) {
      return 2;
    }
    if (completedDaysCount.value === 0) {
      return 1;
    }
    return 3;
  });
  return {
    streaksConfig,
    sortedStreaks,
    activeStreak,
    nextStreak,
    winnerGroup,
    daysDetails,
    completedDaysCount,
    allDaysCompleted,
    currentDayNumber,
    hasClaimedReward,
    isStreakOver,
    showDays,
    showTimer,
    widgetState
  };
});
export {
  StreakWidgetState,
  useStreakRewards
};
//# sourceMappingURL=streakRewards.js.map
