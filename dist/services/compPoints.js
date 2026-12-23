import { CompPointRatesTypes } from "../models/enums/compPoints.js";
import { GameMode } from "../models/enums/gamesConsts.js";
import { useRedeemableCompPointsStore } from "../store/compPoints/redeemableCompPointsStore.js";
import { useStatusCompPointsStore } from "../store/compPoints/statusCompPointsStore.js";
import { useUserInfo } from "../store/user/userInfo.js";
import { exchangeCompPointRateBySlug, exchangeToMoneyReq, loadCompPointRateBySlug, loadRatesMoneyReq, loadUserCompPointsReq } from "./api/requests/compPoints.js";
import { loadFilteredGames } from "./api/requests/games.js";
import { loadLotteryStatuses } from "./lotteries.js";
function sortRates(list) {
  return list.sort((prev, next) => {
    return prev.rates ? prev.rates[0].points - next.rates[0].points : prev.rate.points - next.rate.points;
  });
}
async function exchangeBySlug(payload, slug) {
  const userInfoStore = useUserInfo();
  await exchangeCompPointRateBySlug(
    slug,
    {
      exchange: {
        ...payload,
        currency: userInfoStore.getUserCurrency
      }
    }
  );
  if (slug === CompPointRatesTypes.LOTTERIES) {
    await loadLotteryStatuses();
  } else {
    await loadUserCompPoints();
  }
}
async function loadRates() {
  const redeemableCompPointsStore = useRedeemableCompPointsStore();
  const [money, lootBoxes, freeSpins, lotteries] = await Promise.all(Object.values(CompPointRatesTypes).map((key) => loadCompPointRateBySlug(key)));
  redeemableCompPointsStore.setRates({
    MONEY_REWARD: money,
    FREE_SPINS: freeSpins.length ? freeSpins : redeemableCompPointsStore.getMockCards?.FREE_SPINS || [],
    SPECIAL_REWARDS: [...lootBoxes, ...lotteries]
  });
}
async function getGameInfo(gameIds, routeName) {
  const userInfoStore = useUserInfo();
  const [game] = Object.values(await loadFilteredGames({ game_ids: gameIds }));
  if (!game) {
    return null;
  }
  return {
    name: routeName,
    params: {
      name: game.seo_title || "",
      producer: game.provider || ""
    },
    query: { mode: userInfoStore.getIsLogged ? GameMode.Real : GameMode.Demo }
  };
}
async function loadUserCompPoints() {
  const { updateCompPoints } = useStatusCompPointsStore();
  const data = await loadUserCompPointsReq();
  if (!data) {
    return;
  }
  updateCompPoints(data);
}
async function exchangeToMoney({ points, group, currency }) {
  await exchangeToMoneyReq({ points, group, currency });
  await loadUserCompPoints();
}
async function loadRatesMoney() {
  const ratesResponse = await loadRatesMoneyReq();
  const { setRatesMoney } = useStatusCompPointsStore();
  if (!ratesResponse) {
    return;
  }
  setRatesMoney(ratesResponse);
}
export {
  exchangeBySlug,
  exchangeToMoney,
  getGameInfo,
  loadRates,
  loadRatesMoney,
  loadUserCompPoints,
  sortRates
};
//# sourceMappingURL=compPoints.js.map
