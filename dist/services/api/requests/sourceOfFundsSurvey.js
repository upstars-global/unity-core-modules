import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function createSourceOfFundsSurveyTicketReq(payload) {
  try {
    const { data } = await http().post(
      `${FE_API_PREFIX}/freshdesk/tickets`,
      payload
    );
    return data;
  } catch (error) {
    log.error("CREATE_SOURCE_OF_FUNDS_SURVEY_TICKET_ERROR", error);
    throw error;
  }
}
export {
  createSourceOfFundsSurveyTicketReq
};
//# sourceMappingURL=sourceOfFundsSurvey.js.map
