import { FE_API_PREFIX } from "../../../consts/apiConfig.js";
import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function checkEmail(email) {
  try {
    const { data } = await http().post(`${FE_API_PREFIX}/check-email`, { email });
    return data;
  } catch (error) {
    log.error("CHECK_EMAIL_VERIFY_ERROR", error);
    throw error;
  }
}
async function signIn(user, config) {
  try {
    const { data } = await http().post("/api/users/sign_in", {
      user
    }, config);
    return data;
  } catch (error) {
    log.error("SIGN_IN_ERROR", error);
    throw error;
  }
}
async function signOut() {
  try {
    await http().delete("/api/users/sign_out");
  } catch (error) {
    log.error("LOGOUT_REQUEST_ERROR", error);
    throw error;
  }
}
async function registerUser(registrationData) {
  try {
    const { data } = await http().post("/api/users", registrationData);
    return data;
  } catch (error) {
    log.error("REGISTRATION_REQUEST_ERROR", error);
    throw error;
  }
}
async function userAccessCheckReq(user) {
  try {
    const response = await http().post(`${FE_API_PREFIX}/users/access_check`, { user });
    return response;
  } catch (error) {
    log.error("COVERY_VERIFY_ERROR", error);
    throw error;
  }
}
export {
  checkEmail,
  registerUser,
  signIn,
  signOut,
  userAccessCheckReq
};
//# sourceMappingURL=auth.js.map
