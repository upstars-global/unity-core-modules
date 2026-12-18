import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadUserLimitsReq() {
  try {
    const { data } = await http().get("/api/user_limits");
    return data;
  } catch (err) {
    log.error("LOAD_USER_LIMITS_REQ_ERROR", err);
    throw err;
  }
}
async function createNewUserLimitReq(dataLimit) {
  try {
    await http().post("/api/user_limits", dataLimit);
  } catch (err) {
    log.error("CREATE_NEW_USER_LIMIT_REQ_ERROR", err);
    throw err;
  }
}
async function updateUserLimitReq(dataLimit) {
  try {
    await http().post("/api/user_limits", dataLimit);
  } catch (err) {
    log.error("UPDATE_USER_LIMIT_REQ_ERROR", err);
    throw err;
  }
}
async function deleteUserLimitReq(limitId) {
  try {
    await http().delete(`/api/user_limits/${limitId}`);
  } catch (err) {
    log.error("DELETE_USER_LIMIT_REQ_ERROR", err);
    throw err;
  }
}
async function confirmUserLimitChangeReq(token) {
  try {
    await http().post("/api/user_limits/confirm", { token });
  } catch (err) {
    log.error("CONFIRM_USER_LIMIT_CHANGE_REQ_ERROR", err);
    throw err;
  }
}
export {
  confirmUserLimitChangeReq,
  createNewUserLimitReq,
  deleteUserLimitReq,
  loadUserLimitsReq,
  updateUserLimitReq
};
//# sourceMappingURL=userLimits.js.map
