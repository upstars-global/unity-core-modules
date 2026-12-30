import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadLocalesReq(query) {
  try {
    const { data } = await http().get(`/api/info/locales?${query}`);
    return data;
  } catch (err) {
    log.error("LOAD_LOCALES_ERR", err);
    throw err;
  }
}
async function updateLocalesReq({ locale }) {
  try {
    return http().patch("/api/player/update_locale", { locale });
  } catch (err) {
    log.error("UPDATE_USER_LOCALE", err);
    throw err;
  }
}
export {
  loadLocalesReq,
  updateLocalesReq
};
//# sourceMappingURL=multilang.js.map
