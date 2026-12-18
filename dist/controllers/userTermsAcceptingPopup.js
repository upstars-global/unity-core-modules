import { defineAsyncComponent, computed } from "vue";
import { getUnityAdapter } from "../core/registry.js";
import { updateAuthDetailsProviders } from "../services/user.js";
import { useMultilangStore } from "../store/multilang.js";
import { useUserInfo } from "../store/user/userInfo.js";
import { log } from "./Logger.js";
const supportPopup = defineAsyncComponent(() => getUnityAdapter("supportPopup"));
function useUserTermsAcceptingPopup() {
  const userInfoStore = useUserInfo();
  const multilangStore = useMultilangStore();
  const isUserTermsAccepted = computed(() => {
    return userInfoStore.getUserInfo.auth_fields_missed?.includes("terms_acceptance");
  });
  const isUserTermsNotAccepted = isUserTermsAccepted;
  const isUserCountryFieldMissing = computed(() => {
    return userInfoStore.getUserInfo.auth_fields_missed?.includes("country");
  });
  function runShowingTermsPopup(autoAccept = false) {
    if (!isUserTermsNotAccepted.value) {
      return;
    }
    if (autoAccept) {
      acceptTerms();
      return;
    }
    showAcceptTermsPopup();
  }
  function acceptTerms() {
    const country = multilangStore.getUserGeo;
    return updateAuthDetailsProviders({
      user: {
        terms_acceptance: true,
        ...isUserCountryFieldMissing.value ? { country } : {}
      }
    });
  }
  function showAcceptTermsPopup() {
    getUnityAdapter("modal").then((modal) => {
      modal.show({
        name: "modal-support",
        component: supportPopup,
        mobileFriendly: true,
        blockCloseOverlay: true,
        fullScreenMobile: true,
        props: {
          acceptHandler: acceptTerms
        }
      });
    }).catch((error) => {
      log.error("SHOW_ACCEPT_TERMS_POPUP_ERROR", error);
    });
  }
  return {
    isUserTermsNotAccepted,
    // for naming consistency
    isUserTermsAccepted,
    // can be removed after refactoring king
    runShowingTermsPopup,
    showAcceptTermsPopup,
    acceptTerms
  };
}
export {
  useUserTermsAcceptingPopup
};
//# sourceMappingURL=userTermsAcceptingPopup.js.map
