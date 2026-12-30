import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function getClientContext() {
  try {
    const { data } = await http().get(`${FE_API_PREFIX}/client-context`);
    return data;
  } catch (err) {
    log.error("LOAD_CLIENT_CONTEXT_ERROR", err);
    throw err;
  }
}
export {
  getClientContext
};
//# sourceMappingURL=context.js.map
