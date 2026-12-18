import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadTournamentsListReq() {
  try {
    const { data } = await http().get("/api/tournaments");
    return data;
  } catch (err) {
    log.error("LOAD_USER_TOURNAMENTS_ERROR", err);
    throw err;
  }
}
async function loadTournamentByIdReq(id) {
  try {
    const { data } = await http().get(`/api/tournaments/${id}`);
    return data;
  } catch (err) {
    log.error("LOAD_TOURNAMENT_BY_ID_ERROR", err);
  }
}
async function chooseTournamentReq(id) {
  try {
    const { data } = await http().post(
      `/api/tournaments/${id}/confirm`,
      { confirmed: true }
    );
    return data;
  } catch (err) {
    log.error("CHOOSE_TOURNAMENT_ERROR", err);
    throw err;
  }
}
async function loadUserTournamentsReq() {
  try {
    const { data } = await http().get("/api/tournaments/player");
    return data;
  } catch (err) {
    log.error("LOAD_USER_TOURNAMENTS_ERROR", err);
    throw err;
  }
}
async function loadQuestDataReq(questList) {
  try {
    if (questList.length === 0) {
      return [];
    }
    const questIds = questList.map((questItem) => questItem.id);
    const statusesMap = await loadBatchTournamentStatusesReq(questIds);
    return questIds.map((id) => {
      const playerData = statusesMap[id];
      if (!playerData) return {};
      return {
        tournament_id: playerData.tournament_id,
        nickname: playerData.nickname,
        user_confirmed: null,
        bets: Number(playerData.bets) || 0,
        bet_cents: playerData.bet_cents,
        wins: Number(playerData.wins) || 0,
        win_cents: playerData.win_cents,
        rate: playerData.rate,
        games_taken: playerData.games_taken,
        award_place: null,
        award_place_in_team: null,
        points: playerData.points,
        tournament_team_id: null
      };
    }).filter(Boolean);
  } catch (err) {
    log.error("LOAD_QUESTS_DATA_ERROR", err);
  }
}
async function updateUserStatusesReq(id) {
  try {
    const { data } = await http().get(`/api/tournaments/${id}/status`);
    return data;
  } catch (err) {
    log.error("LOAD_CURRENT_USER_TOUR_STATUSES_ERROR", err);
    throw err;
  }
}
async function loadRecentTournamentsReq() {
  try {
    const { data } = await http().get("/api/tournaments/recent");
    return data;
  } catch (err) {
    log.error("LOAD_RECENT_TOURNAMENTS_ERROR", err);
    throw err;
  }
}
async function loadBatchTournamentStatusesReq(ids) {
  try {
    const urls = ids.map((id) => `api/tournaments/${id}/status`);
    const uniqueUrls = Array.from(new Set(urls));
    const CHUNK_SIZE = 12;
    const urlChunks = [];
    for (let i = 0; i < uniqueUrls.length; i += CHUNK_SIZE) {
      urlChunks.push(uniqueUrls.slice(i, i + CHUNK_SIZE));
    }
    const transformedData = {};
    for (const chunk of urlChunks) {
      const params = new URLSearchParams();
      chunk.forEach((url) => params.append("url[]", url));
      const { data } = await http().get(`/batch?${params.toString()}`);
      if (typeof data === "object" && data !== null) {
        Object.values(data).forEach((playerData) => {
          if (playerData && playerData.tournament_id) {
            transformedData[playerData.tournament_id] = playerData;
          }
        });
      }
    }
    return transformedData;
  } catch (err) {
    log.error("LOAD_BATCH_TOURNAMENT_STATUSES_ERROR", err);
    throw err;
  }
}
export {
  chooseTournamentReq,
  loadBatchTournamentStatusesReq,
  loadQuestDataReq,
  loadRecentTournamentsReq,
  loadTournamentByIdReq,
  loadTournamentsListReq,
  loadUserTournamentsReq,
  updateUserStatusesReq
};
//# sourceMappingURL=tournaments.js.map
