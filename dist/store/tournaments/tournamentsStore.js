import { defineStore, storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { log } from "../../controllers/Logger.js";
import { isAchievement } from "../../helpers/achievementHelpers.js";
import { parseJson } from "../../helpers/parseJson.js";
import { promoFilterAndSettings, statusForTournament } from "../../helpers/promoHelpers.js";
import { isQuest } from "../../helpers/questHelpers.js";
import { sanitizeUserTourStatuses } from "../../helpers/tournaments.js";
import { PromoType } from "../../models/enums/tournaments.js";
import { loadBatchTournamentStatusesReq } from "../../services/api/requests/tournaments.js";
import { useBannerStore } from "../banners.js";
import { useCMS } from "../CMS.js";
import { useUserStatuses } from "../user/userStatuses.js";
const useTournamentsStore = defineStore("tournamentsStore", () => {
  const currentTournament = ref(null);
  const currentUserTournamentsStatuses = ref([]);
  const recentTournaments = ref([]);
  const tournamentsList = ref([]);
  const userTournaments = ref([]);
  const { snippets } = storeToRefs(useCMS());
  const { banners } = storeToRefs(useBannerStore());
  const { getUserGroups } = storeToRefs(useUserStatuses());
  const getAllTournamentsOnlyUser = computed(() => {
    return promoFilterAndSettings(tournamentsList.value, PromoType.TOURNAMENT);
  });
  const getTournamentsList = computed(() => {
    const tournaments = tournamentsList.value.filter(({ frontend_identifier }) => {
      return !isQuest(frontend_identifier) && !isAchievement(frontend_identifier);
    });
    return promoFilterAndSettings(tournaments, PromoType.TOURNAMENT);
  });
  const getCustomTournamentsList = computed(() => {
    try {
      const userGroups = new Set(getUserGroups.value);
      return snippets.value.reduce((result, snippet) => {
        if (!snippet.categories.includes("tournament")) {
          return result;
        }
        const tournament = parseJson(
          snippet.content,
          "PARSE_TOURNAMENT_ITEM_ERROR",
          snippet.id
        );
        if (tournament && (!tournament.group_ids?.length || tournament.group_ids.some((groupId) => userGroups.has(groupId)))) {
          result.push({
            ...tournament,
            custom: true,
            status: statusForTournament(tournament),
            type: PromoType.TOURNAMENT
          });
        }
        return result;
      }, []);
    } catch (error) {
      log.error("GET_CUSTOM_TOURNAMENTS_LIST_ERROR", error);
      return [];
    }
  });
  const getActiveTournamentsList = computed(() => {
    return getTournamentsList.value.filter((item) => {
      return item.in_progress;
    });
  });
  const getCurrentTournament = computed(() => {
    if (!currentTournament.value?.frontend_identifier) {
      return {};
    }
    const banner = banners.value.find(({ frontend_identifier }) => {
      return currentTournament.value?.frontend_identifier && frontend_identifier?.includes(currentTournament.value?.frontend_identifier);
    });
    return {
      ...currentTournament.value,
      // @ts-expect-error Property 'status' does not exist on type 'ITournament'.
      status: statusForTournament(currentTournament.value),
      type: PromoType.TOURNAMENT,
      file: {
        ...banner
      }
    };
  });
  function getTournamentBySlug(slug) {
    const list = [...getTournamentsList.value, ...getCustomTournamentsList.value];
    return list.find((item) => {
      return item.id === slug;
    }) || {};
  }
  const getTournamentById = (id) => {
    return getTournamentsList.value.find((item) => {
      return item.id === id;
    });
  };
  const getUserTournamentById = computed(() => {
    return (idTour) => {
      return getTournamentsList.value.find(({ id }) => {
        return id === idTour;
      });
    };
  });
  const getStatusTournamentById = computed(() => {
    return (id) => {
      return currentUserTournamentsStatuses.value.find(({ tournament_id }) => {
        return tournament_id === id;
      });
    };
  });
  const getRecentTournaments = computed(() => {
    return recentTournaments.value.map((tour) => {
      const image = tournamentsList.value.filter(({ id }) => {
        return currentTournament.value?.frontend_identifier && String(id).includes(currentTournament.value?.frontend_identifier);
      });
      if (tour) {
        return {
          ...tour,
          status: statusForTournament(tour),
          type: PromoType.TOURNAMENT,
          // @ts-expect-error Property 'url' does not exist on typer .
          image: image?.url,
          file: image
        };
      }
    });
  });
  function reloadTournaments() {
    currentTournament.value = null;
  }
  function clearTournamentUserData() {
    currentUserTournamentsStatuses.value = [];
    userTournaments.value = [];
    tournamentsList.value = [];
  }
  function setRecentTournaments(newList) {
    recentTournaments.value = newList;
  }
  function setTournamentsList(newList) {
    tournamentsList.value = newList;
  }
  function setCurrentTournament(tournament) {
    currentTournament.value = tournament;
  }
  function setCurrentUserTournamentsStatuses(statuses) {
    currentUserTournamentsStatuses.value = statuses;
  }
  function setUserTournaments(tournaments) {
    userTournaments.value = tournaments;
  }
  function updateUserTournament(indexTourForUpdate, indexUserForUpdate, newStatus) {
    userTournaments.value[indexTourForUpdate].top_players[indexUserForUpdate] = newStatus;
  }
  async function fetchStatuses(ids) {
    if (ids.length === 0) {
      return;
    }
    try {
      const hasUserTourStatuses = Boolean(currentUserTournamentsStatuses.value.length);
      const statusesMap = await loadBatchTournamentStatusesReq(ids);
      const statuses = ids.map((id) => statusesMap[id]).filter(Boolean);
      const newStatuses = hasUserTourStatuses ? sanitizeUserTourStatuses(currentUserTournamentsStatuses.value, statuses) : statuses;
      setCurrentUserTournamentsStatuses(newStatuses);
    } catch (error) {
      log.error("FETCH_TOURNAMENT_STATUSES_ERROR", error);
    }
  }
  return {
    currentTournament,
    currentUserTournamentsStatuses,
    recentTournaments,
    tournamentsList,
    userTournaments,
    getAllTournamentsOnlyUser,
    getTournamentsList,
    getCustomTournamentsList,
    getActiveTournamentsList,
    getCurrentTournament,
    getTournamentBySlug,
    getTournamentById,
    getUserTournamentById,
    getStatusTournamentById,
    getRecentTournaments,
    setTournamentsList,
    setCurrentTournament,
    setCurrentUserTournamentsStatuses,
    reloadTournaments,
    setUserTournaments,
    setRecentTournaments,
    clearTournamentUserData,
    updateUserTournament,
    fetchStatuses
  };
});
export {
  useTournamentsStore
};
//# sourceMappingURL=tournamentsStore.js.map
