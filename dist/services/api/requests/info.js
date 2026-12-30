import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadCountriesReq() {
  try {
    const { data } = await http().get("/api/info/countries");
    return data;
  } catch (err) {
    log.error("LOAD_COUNTRIES_ERROR", err);
  }
}
async function loadCurrenciesReq() {
  try {
    const { data } = await http().get("/api/info/currencies");
    return data;
  } catch (err) {
    log.error("LOAD_CURRENCIES_ERROR", err);
  }
}
async function loadProjectInfoReq() {
  try {
    const { data } = await http().get("/api/info/project");
    return data;
  } catch (err) {
    log.error("LOAD_PROJECT_INFO_ERROR", err);
  }
}
async function loadCryptoExchangeRatesReq() {
  try {
    const { data } = await http().get("/api/info/crypto_exchange_rates");
    return data;
  } catch (err) {
    log.error("LOAD_CRYPTO_EXCHANGE_RATES_ERROR", err);
  }
}
export {
  loadCountriesReq,
  loadCryptoExchangeRatesReq,
  loadCurrenciesReq,
  loadProjectInfoReq
};
//# sourceMappingURL=info.js.map
