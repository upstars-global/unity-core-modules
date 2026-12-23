import CoveryController from "../controllers/CoveryController.js";
import { log } from "../controllers/Logger.js";
import { CloudflareChallengeReason } from "../models/cloudflareChallenge.js";
import { EventBus } from "../plugins/EventBus.js";
import { useUserInfo } from "../store/user/userInfo.js";
import { checkEmail, signIn, signOut, registerUser } from "./api/requests/auth.js";
function resolveLoginChallengeReason(customLoginReg) {
  return customLoginReg === "yes" ? CloudflareChallengeReason.Registration : CloudflareChallengeReason.Login;
}
async function checkEmailVerify(email) {
  return checkEmail(email);
}
function createLoginTwoFactor({ loadAuthData }) {
  return async function loginTwoFactor(otp) {
    try {
      const { toggleUserIsLogged } = useUserInfo();
      const data = await signIn({ otp_attempt: otp });
      await loadAuthData();
      toggleUserIsLogged(true);
      return data;
    } catch ({ response }) {
      log.error("LOGIN_TWO_FACTORS_ERROR", response);
      throw response.data;
    }
  };
}
function createLogin({ loadAuthData, clearFreshChatUser }) {
  return async function login(formData) {
    try {
      const {
        email,
        password,
        captcha,
        route,
        custom_login_reg,
        challengeReason,
        challengeReturnTo
      } = formData;
      const { toggleUserIsLogged } = useUserInfo();
      await clearFreshChatUser();
      const data = await signIn({
        email,
        password,
        dfpc: CoveryController.deviceFingerprint(),
        captcha,
        custom_login_reg
      }, {
        challengeContext: {
          reason: challengeReason || resolveLoginChallengeReason(custom_login_reg),
          returnTo: challengeReturnTo
        }
      });
      await loadAuthData({ route });
      toggleUserIsLogged(true);
      return data;
    } catch ({ response }) {
      log.error("LOGIN_ERROR", response);
      throw response;
    }
  };
}
function createLogout({ clearFreshChatUser, resetAuthData }) {
  return async function logout(redirect) {
    try {
      await clearFreshChatUser();
      await signOut();
      await resetAuthData(redirect);
    } catch ({ response }) {
      log.error("LOGOUT_ERROR", response);
    }
  };
}
function createRegistration({ loadAuthData }) {
  return async function registration(registrationData) {
    if (registrationData.user) {
      registrationData.user.dfpc = CoveryController.deviceFingerprint();
    }
    try {
      const data = await registerUser(registrationData);
      const { setUserData, toggleUserIsLogged } = useUserInfo();
      setUserData(data);
      await loadAuthData();
      toggleUserIsLogged(true);
      EventBus.$emit("user.registration");
      return data;
    } catch ({ response }) {
      log.error("REGISTRATION_ERROR", response);
      throw response;
    }
  };
}
export {
  checkEmailVerify,
  createLogin,
  createLoginTwoFactor,
  createLogout,
  createRegistration
};
//# sourceMappingURL=auth.js.map
