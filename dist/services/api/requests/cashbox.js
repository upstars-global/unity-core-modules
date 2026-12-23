import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function sendTransactionMetricReq(metric) {
  try {
    return await http().post(`${FE_API_PREFIX}/metrics/transaction-metric`, metric);
  } catch ({ response }) {
    log.error("SEND_TRANSACTION_METRIC", response);
  }
}
export {
  sendTransactionMetricReq
};
//# sourceMappingURL=cashbox.js.map
