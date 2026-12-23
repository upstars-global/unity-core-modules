import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadLogoConfigReq() {
  try {
    const { data } = await http().get(`${FE_API_PREFIX}/config/logo-config`);
    return data;
  } catch (err) {
    log.error("LOAD_LOGO_CONFIG_ERROR", err);
  }
}
export {
  loadLogoConfigReq
};
//# sourceMappingURL=logo.js.map
