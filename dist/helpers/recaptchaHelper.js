import { storeToRefs } from "pinia";
import { load } from "recaptcha-v3";
import { useUserInfo } from "../store/user/userInfo.js";
let countRetries = 0;
async function generateCaptcha(recaptchaAction) {
  countRetries++;
  const { getSettings } = storeToRefs(useUserInfo());
  if (countRetries >= 5) {
    return;
  }
  if (!getSettings.value?.recaptcha) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return generateCaptcha(recaptchaAction);
  }
  try {
    const recaptcha = await load(getSettings.value.recaptcha, {
      autoHideBadge: true
    });
    return await recaptcha.execute(recaptchaAction);
  } catch (error) {
    console.error("Error in generateCaptcha", JSON.stringify(error));
  }
}
export {
  generateCaptcha
};
//# sourceMappingURL=recaptchaHelper.js.map
