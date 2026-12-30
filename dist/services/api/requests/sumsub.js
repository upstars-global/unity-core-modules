import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function getSumsubTokenReq(levelName) {
  try {
    const params = levelName ? { levelName } : {};
    const { data } = await http().get("/api/sumsub/access_token", { params });
    return data;
  } catch (err) {
    log.error("GET_SUMSUB_TOKEN_REQ_ERROR", err);
  }
}
async function getSumsubAccessTokenDirectReq(userId, levelName) {
  try {
    const { data } = await http().post(
      "/api-fe/sumsub/access-token",
      { userId: String(userId), levelName }
    );
    return data;
  } catch (err) {
    log.error("GET_SUMSUB_ACCESS_TOKEN_DIRECT_ERROR", err);
  }
}
async function getSumsubVerificationStatusReq(userId) {
  try {
    const { data } = await http().get(
      `/api-fe/sumsub/verification-status?userId=${encodeURIComponent(String(userId))}`
    );
    return data;
  } catch (err) {
    log.error("GET_SUMSUB_VERIFICATION_STATUS_ERROR", err);
  }
}
export {
  getSumsubAccessTokenDirectReq,
  getSumsubTokenReq,
  getSumsubVerificationStatusReq
};
//# sourceMappingURL=sumsub.js.map
