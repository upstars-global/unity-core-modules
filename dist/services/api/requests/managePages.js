import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadManagePagesConfigReq() {
  try {
    const { data } = await http().get(`${FE_API_PREFIX}/config/manage-promotion-pages`);
    return data;
  } catch (err) {
    log.error("LOAD_MANAGE_PAGES_CONFIG_ERROR", err);
  }
}
export {
  loadManagePagesConfigReq
};
//# sourceMappingURL=managePages.js.map
