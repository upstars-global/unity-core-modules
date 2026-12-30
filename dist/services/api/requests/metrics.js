import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { getUtmParamsFromCookies } from "../../../controllers/utmParams.js";
import { getErrorMessage } from "../../../helpers/formErrorMessageHelper.js";
import { concatValues } from "../../../helpers/objectsHelpers.js";
import { http } from "../http.js";
function prepareErrorsForMetric(errorsCollection) {
  const collectErrors = [];
  Object.entries(errorsCollection).forEach(([key, messages]) => {
    if (messages.length) {
      return collectErrors.push({ key, firstMessage: getErrorMessage(messages) });
    }
  });
  return collectErrors;
}
async function sendMetricsErrorsValidationForm(data) {
  try {
    const { side, component, errors } = data;
    await http().post(`${FE_API_PREFIX}/metrics-errors-validation`, {
      side,
      component,
      errors: prepareErrorsForMetric(errors)
    });
  } catch (err) {
    log.error("SEND_METRICS_ERRORS_VALIDATION_FORM_ERROR", err);
  }
}
async function sendTransactionToCovery(data) {
  try {
    return await http().post("/api/users/transaction", data);
  } catch (err) {
    log.error("SEND_COVERY_TRANSACTION_ERROR", err);
    throw err;
  }
}
async function sendUtmSetMetrics(utmMetrics) {
  try {
    return await http().post(`${FE_API_PREFIX}/log_utm_set`, {
      utmMetrics
    });
  } catch (err) {
    log.error("SEND_UTM_SET_METRICS", err);
  }
}
async function sendUtmSendMetrics(utmMetrics) {
  try {
    return await http().post(`${FE_API_PREFIX}/log_utm_send`, {
      utmMetrics
    });
  } catch (err) {
    log.error("SEND_UTM_SEND_METRICS", err);
  }
}
var UtmMetricsActions = /* @__PURE__ */ ((UtmMetricsActions2) => {
  UtmMetricsActions2["SET_UTM"] = "setUtm";
  UtmMetricsActions2["SEND_UTM"] = "sendUtm";
  return UtmMetricsActions2;
})(UtmMetricsActions || {});
function getUtmMetricsLogAction(actionType) {
  const actionsMap = {
    setUtm: sendUtmSetMetrics,
    sendUtm: sendUtmSendMetrics
  };
  const utmParams = getUtmParamsFromCookies();
  const utmValString = concatValues(utmParams);
  if (utmValString) {
    actionsMap[actionType](utmParams);
  }
}
const metrics = {};
export {
  UtmMetricsActions,
  metrics as default,
  getUtmMetricsLogAction,
  sendMetricsErrorsValidationForm,
  sendTransactionToCovery,
  sendUtmSendMetrics,
  sendUtmSetMetrics
};
//# sourceMappingURL=metrics.js.map
