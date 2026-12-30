import { storeToRefs } from "pinia";
import { isExistData } from "../helpers/isExistData.js";
import { isQuest } from "../helpers/questHelpers.js";
import { sanitizeUserTourStatuses } from "../helpers/tournaments.js";
import { useQuestStore } from "../store/quest/questStore.js";
import { useTournamentsStore } from "../store/tournaments/tournamentsStore.js";
import { useUserInfo } from "../store/user/userInfo.js";
import { chooseTournamentReq, loadBatchTournamentStatusesReq, loadQuestDataReq, loadRecentTournamentsReq, loadTournamentByIdReq, loadTournamentsListReq, loadUserTournamentsReq } from "./api/requests/tournaments.js";
async function loadQuestsData(tournamentsList) {
  const { getIsLogged } = storeToRefs(useUserInfo());
  const { setQuestsList, setNewStatusesUserQuest } = useQuestStore();
  const filteredQuestsList = tournamentsList.filter((tournament) => isQuest(tournament.frontend_identifier));
  setQuestsList(filteredQuestsList);
  if (getIsLogged.value) {
    const statuses = await loadQuestDataReq(filteredQuestsList) || [];
    setNewStatusesUserQuest(statuses);
  }
}
async function loadTournaments() {
  const tournamentsStore = useTournamentsStore();
  const { tournamentsList } = storeToRefs(tournamentsStore);
  if (isExistData(tournamentsList.value)) {
    return tournamentsList.value;
  }
  const tournamentsResponse = await loadTournamentsListReq();
  const filteredTournaments = tournamentsResponse.filter(({ frontend_identifier }) => frontend_identifier !== "nonvisible");
  tournamentsStore.setTournamentsList(filteredTournaments);
}
async function loadTournamentBySlug(slug) {
  const tournamentsStore = useTournamentsStore();
  const { currentTournament } = storeToRefs(tournamentsStore);
  if (currentTournament.value?.id === slug) {
    return currentTournament.value;
  }
  tournamentsStore.setCurrentTournament({});
  if (Number(slug)) {
    const tournament = await loadTournamentByIdReq(slug) ?? {};
    tournamentsStore.setCurrentTournament(tournament);
  }
  return currentTournament.value;
}
async function loadCurrentUserTourStatusesBatch() {
  try {
    const tournamentsStore = useTournamentsStore();
    const { currentUserTournamentsStatuses, getAllTournamentsOnlyUser } = storeToRefs(tournamentsStore);
    const hasUserTourStatuses = Boolean(currentUserTournamentsStatuses.value.length);
    const tournamentIds = getAllTournamentsOnlyUser.value.map((tourItem) => tourItem.id);
    if (tournamentIds.length === 0) {
      return;
    }
    const statusesMap = await loadBatchTournamentStatusesReq(tournamentIds);
    const statuses = tournamentIds.map((id) => statusesMap[id]).filter(Boolean);
    const newStatuses = hasUserTourStatuses ? sanitizeUserTourStatuses(currentUserTournamentsStatuses.value, statuses) : statuses;
    tournamentsStore.setCurrentUserTournamentsStatuses(newStatuses);
  } catch (error) {
    console.error("Error loading batch tournament statuses:", error);
  }
}
async function loadUserTournaments() {
  const tournamentsStore = useTournamentsStore();
  const { currentUserTournamentsStatuses, getAllTournamentsOnlyUser } = storeToRefs(tournamentsStore);
  const tournaments = await loadUserTournamentsReq();
  tournamentsStore.setUserTournaments(tournaments);
  const tournamentIds = getAllTournamentsOnlyUser.value.map((tourItem) => tourItem.id);
  const existingStatusIds = currentUserTournamentsStatuses.value.map((status) => status.tournament_id);
  const missingStatuses = tournamentIds.filter((id) => !existingStatusIds.includes(id));
  if (missingStatuses.length > 0) {
    await loadCurrentUserTourStatusesBatch();
  }
}
async function chooseTournament(id) {
  await chooseTournamentReq(id);
  await loadUserTournaments();
}
async function loadRecentTournaments() {
  const tournamentsStore = useTournamentsStore();
  const recentTournaments = await loadRecentTournamentsReq();
  tournamentsStore.setRecentTournaments(recentTournaments);
}
async function updateUserTourStatuses(data) {
  const tournamentsStore = useTournamentsStore();
  const { currentUserTournamentsStatuses, userTournaments } = storeToRefs(tournamentsStore);
  tournamentsStore.setCurrentUserTournamentsStatuses(sanitizeUserTourStatuses(currentUserTournamentsStatuses.value, data));
  data.forEach((newStatus) => {
    const indexTourForUpdate = userTournaments.value.findIndex(({ id }) => {
      return id === newStatus.tournament_id;
    });
    const indexUserForUpdate = userTournaments.value[indexTourForUpdate]?.top_players?.findIndex((item) => {
      return item.award_place === newStatus.award_place && item.nickname === newStatus.nickname;
    });
    if (indexTourForUpdate >= 0 && indexUserForUpdate >= 0) {
      tournamentsStore.updateUserTournament(indexTourForUpdate, indexUserForUpdate, newStatus);
    }
  });
}
export {
  chooseTournament,
  loadCurrentUserTourStatusesBatch,
  loadQuestsData,
  loadRecentTournaments,
  loadTournamentBySlug,
  loadTournaments,
  loadUserTournaments,
  updateUserTourStatuses
};
//# sourceMappingURL=tournaments.js.map
