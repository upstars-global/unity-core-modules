import { defineStore } from "pinia";
import { ref, computed } from "vue";
import "../../helpers/dayjs.js";
import { useEnvironments } from "../environments.js";
import { useUserStatuses } from "./userStatuses.js";
import dayjs from "dayjs";
function prepareVipAdventureCollectionDays(configDays, userStatuses) {
  return configDays.map((configDayItem) => {
    const { day, step, stepTotal } = parseAdventuresTitleDayConfig(configDayItem.title);
    return {
      day,
      step,
      stepTotal,
      isCompleted: userStatuses.some(({ name }) => name === configDayItem.title),
      ...configDayItem
    };
  });
}
function parseAdventuresTitleDayConfig(title) {
  const [__, stepInfo, day] = title.split("__");
  const [step, stepTotal] = stepInfo.split("/");
  return {
    day,
    step: Number(step),
    stepTotal: Number(stepTotal)
  };
}
function parseGiftAdventureTitle(title) {
  if (title.includes("__")) {
    const [__, step, day, giftTitle] = title.split("__");
    return {
      step: Number(step),
      day,
      giftTitle
    };
  }
  return title;
}
const useVipAdventures = defineStore("vipAdventures", () => {
  const userStatuses = useUserStatuses();
  const userVipStatusProgress = ref();
  const vipAdventuresFullConfig = ref();
  const isConfigLoaded = ref(false);
  const vipAdvGroups = computed(() => {
    const prizes = vipAdventuresFullConfig.value?.prizes;
    return prizes ? Object.keys(prizes) : [];
  });
  const userGroupForAdventure = computed(() => {
    return vipAdvGroups.value.find(
      (id) => userStatuses.getUserGroups.some((groupId) => String(groupId) === String(id))
    );
  });
  const vipAdventuresConfigFile = computed(() => {
    const prizes = vipAdventuresFullConfig.value?.prizes;
    if (!prizes || !userGroupForAdventure.value) {
      return;
    }
    return prizes[userGroupForAdventure.value];
  });
  const vipAdventuresVariables = computed(() => {
    const variables = vipAdventuresFullConfig.value?.variables;
    if (!variables || !userGroupForAdventure.value) {
      return {};
    }
    return variables[userGroupForAdventure.value] ?? {};
  });
  const toDay = computed(() => {
    const { useMocker } = useEnvironments();
    const dayMocker = parseAdventuresTitleDayConfig(vipAdventuresConfigFile.value?.[2]?.title || "__")?.day;
    return useMocker && dayMocker ? dayjs(dayMocker, "DD/MM/YYYY") : dayjs().utc();
  });
  const calendarConfig = computed(() => {
    if (!vipAdventuresConfigFile.value) {
      return [];
    }
    return vipAdventuresConfigFile.value.map((item, index) => {
      const { day } = parseAdventuresTitleDayConfig(item.title);
      const date = dayjs(day, "DD/MM/YYYY");
      return {
        index,
        fullDate: day,
        day: date.date(),
        weekday: date.weekday(),
        month: date.month(),
        today: toDay.value.format("DD/MM/YYYY") === day,
        isCompleted: userStatuses.getUserStatuses.some(({ name }) => name === item.title)
      };
    });
  });
  const superConfig = computed(() => {
    const calendarLength = calendarConfig.value.length;
    if (!calendarLength) {
      return { index: 0, today: false };
    }
    const lastCalendarDay = calendarConfig.value[calendarLength - 1];
    return {
      index: calendarLength,
      today: dayjs(lastCalendarDay.fullDate, "DD/MM/YYYY").isBefore(toDay.value, "day")
    };
  });
  const vipAdventuresDays = computed(() => {
    if (!vipAdventuresConfigFile.value) {
      return [];
    }
    return prepareVipAdventureCollectionDays(vipAdventuresConfigFile.value, userStatuses.getUserStatuses);
  });
  const superDay = computed(() => {
    if (!vipAdventuresConfigFile.value || !vipAdventuresDays.value.length) {
      return;
    }
    const calendarLength = vipAdventuresDays.value.length;
    const lastCalendarDay = vipAdventuresDays.value[calendarLength - 1];
    return {
      ...lastCalendarDay,
      day: dayjs(lastCalendarDay.day, "DD/MM/YYYY").add(1, "day").format("DD/MM/YYYY"),
      step: lastCalendarDay.step + 1
    };
  });
  return {
    vipAdventuresFullConfig,
    vipAdventuresConfigFile,
    vipAdventuresVariables,
    vipAdventuresDays,
    superDay,
    userVipStatusProgress,
    userGroupForAdventure,
    calendarConfig,
    superConfig,
    toDay,
    isConfigLoaded
  };
});
export {
  parseAdventuresTitleDayConfig,
  parseGiftAdventureTitle,
  useVipAdventures
};
//# sourceMappingURL=vipAdventures.js.map
