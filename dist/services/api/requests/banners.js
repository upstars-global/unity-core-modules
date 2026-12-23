import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadBannersConfigReq(locale) {
  try {
    const { data } = await http({ locale }).get(`${FE_API_PREFIX}/config/banners-config`);
    return data;
  } catch (err) {
    log.error("LOAD_BANNER_CONFIG_ERROR", err);
  }
}
export {
  loadBannersConfigReq
};
//# sourceMappingURL=banners.js.map
