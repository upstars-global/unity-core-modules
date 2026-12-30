import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function exchangeToMoneyReq(exchange) {
  try {
    const { data } = await http().post(
      "/api/comp_points/exchange/money",
      {
        exchange
      }
    );
    return data;
  } catch (err) {
    log.error("EXCHANGE_TO_MONEY_ERROR", err);
  }
}
async function loadRatesMoneyReq() {
  try {
    const { data } = await http().get("/api/comp_points/rates/money");
    return data;
  } catch (err) {
    log.error("LOAD_RATES_MONEY_ERROR", err);
  }
}
async function loadUserCompPointsReq() {
  try {
    const { data } = await http().get("/api/player/comp_points");
    return data;
  } catch (err) {
    log.error("LOAD_USER_COMP_POINTS", err);
  }
}
async function loadCompPointRateBySlug(slug) {
  try {
    const { data } = await http().get(`/api/comp_points/rates/${slug}`);
    return data.map((item) => {
      return {
        ...item,
        type: slug
      };
    });
  } catch (err) {
    log.error("LOAD_COMP-POINT_RATE", err);
  }
}
async function exchangeCompPointRateBySlug(slug, payload) {
  try {
    const { data } = await http().post(`/api/comp_points/exchange/${slug}`, payload);
    return data;
  } catch (err) {
    log.error("EXCHANGE_COMP-POINT", err);
    throw err;
  }
}
export {
  exchangeCompPointRateBySlug,
  exchangeToMoneyReq,
  loadCompPointRateBySlug,
  loadRatesMoneyReq,
  loadUserCompPointsReq
};
//# sourceMappingURL=compPoints.js.map
