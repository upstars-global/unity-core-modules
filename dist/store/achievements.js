import { defineStore, storeToRefs } from "pinia";
import { computed } from "vue";
import { TOURNAMENT_IDS_FOR_ACHIEV, TOUR_ID_ACHIEV_SPIN_COUNT } from "../consts/achievements.js";
import { getUnityConfig } from "../core/registry.js";
import { betSunCompletedInTour, containAchievIdInUserStatuses } from "../helpers/achievementHelpers.js";
import "../helpers/dayjs.js";
import { STATUS_PROMO } from "../models/enums/tournaments.js";
import { useCashboxStore } from "./cashboxStore.js";
import { useLevelsStore } from "./levels/levelsStore.js";
import { useTournamentsStore } from "./tournaments/tournamentsStore.js";
import { useUserStatuses } from "./user/userStatuses.js";
import dayjs from "dayjs";
const defaultDepDateStartCount = "2022-03-29T00:00:00Z";
function showAchievByUserStatus(userStatuses, isEnableConpoints) {
  const {
    idCompointChange,
    idDepCount,
    idDepPs,
    idEmailConfirm,
    idEmailConfirmAndMore,
    idExchangeCoin,
    idsAll
  } = getUnityConfig("achievements");
  const showAchievEmail = userStatuses.some((status) => {
    return idsAll.EMAIL_CONFIRM.includes(Number(status.id));
  });
  const showAchievEmailConfirmAndAction = userStatuses.some((status) => {
    return idsAll.EMAIL_CONFIRM_AND_MORE.includes(Number(status.id));
  });
  const showAchievExCoin = userStatuses.some((status) => {
    return [idExchangeCoin, idCompointChange].includes(Number(status.id));
  });
  const showAchievDepPS = userStatuses.some((status) => {
    return idsAll.DEP_PS.includes(Number(status.id));
  });
  const showAchievDepCount = userStatuses.some((status) => {
    return idsAll.DEP_COUNT.includes(Number(status.id));
  });
  return [
    ...showAchievEmail ? [idEmailConfirm] : [],
    ...showAchievEmailConfirmAndAction ? [idEmailConfirmAndMore] : [],
    ...showAchievExCoin && isEnableConpoints ? [idCompointChange] : [],
    ...showAchievDepPS ? [idDepPs] : [],
    ...showAchievDepCount ? [idDepCount] : []
  ];
}
const useAchievements = defineStore("achievements", () => {
  const userStatuses = useUserStatuses();
  const tournamentsStore = useTournamentsStore();
  const { historyDeposits } = storeToRefs(useCashboxStore());
  const { groups } = storeToRefs(useLevelsStore());
  const getTournamentForAchiev = computed(() => {
    return tournamentsStore.getAllTournamentsOnlyUser.filter((tour) => {
      return TOURNAMENT_IDS_FOR_ACHIEV.includes(String(tour.frontend_identifier));
    });
  });
  const getAchievementsAll = computed(() => {
    const arrayAchievId = showAchievByUserStatus(
      userStatuses.getUserStatuses,
      Boolean(getUnityConfig("featureFlags").enableConpoints)
    );
    const achievByGroups = groups.value.map((itemGroup) => {
      return {
        ...itemGroup,
        id: Number(itemGroup.id)
      };
    }).filter((itemGroup) => {
      return arrayAchievId.includes(itemGroup.id);
    });
    return [
      ...achievByGroups,
      ...getTournamentForAchiev.value
    ];
  });
  const getDepCountForAchiev = computed(() => {
    const countCompletedDeps = historyDeposits.value.filter((itemDep) => {
      return dayjs(itemDep.finished_at).isAfter(dayjs(defaultDepDateStartCount)) && itemDep.success;
    });
    return countCompletedDeps.length;
  });
  const getAchievementsActive = computed(() => {
    return getAchievementsAll.value.filter((itemAchiev) => {
      const frontID = itemAchiev.frontend_identifier;
      const achievStatusArchive = itemAchiev.status === STATUS_PROMO.ARCHIVE;
      if (frontID && achievStatusArchive) {
        return false;
      }
      if (frontID) {
        let tourValue = null;
        if (frontID === TOUR_ID_ACHIEV_SPIN_COUNT) {
          tourValue = tournamentsStore.getStatusTournamentById(itemAchiev.id)?.games_taken;
        } else if (TOURNAMENT_IDS_FOR_ACHIEV.includes(frontID)) {
          tourValue = tournamentsStore.getStatusTournamentById(itemAchiev.id)?.bet_cents;
        }
        if (tourValue) {
          return !betSunCompletedInTour(
            tourValue,
            itemAchiev.money_budget_cents
          );
        }
        return true;
      }
      if (!frontID) {
        const achievValues = Object.values(getUnityConfig("achievements").idsAll);
        const achievArr = achievValues.find((arr) => arr?.includes(itemAchiev.id));
        if (achievArr?.every((id) => userStatuses.getUserGroups.includes(id))) {
          return false;
        }
        return containAchievIdInUserStatuses(userStatuses.getUserStatuses, itemAchiev.id);
      }
    });
  });
  const getAchievementsHistory = computed(() => {
    return getAchievementsAll.value.filter((itemAchiev) => {
      return !getAchievementsActive.value.some((item) => {
        return item.id === itemAchiev.id;
      });
    });
  });
  return {
    getAchievementsAll,
    getDepCountForAchiev,
    getAchievementsActive,
    getAchievementsHistory
  };
});
export {
  useAchievements
};
//# sourceMappingURL=achievements.js.map
