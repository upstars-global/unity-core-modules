import { defineAsyncComponent, computed } from "vue";
import { getUnityAdapter } from "../core/registry.js";
import { updateAuthDetailsProviders } from "../services/user.js";
import { useMultilangStore } from "../store/multilang.js";
import { useUIStore } from "../store/ui.js";
import { useUserInfo } from "../store/user/userInfo.js";
const supportPopup = defineAsyncComponent(() => getUnityAdapter("supportPopup"));
function useUserTermsAcceptingPopup(options = {}) {
  const userInfoStore = useUserInfo();
  const multilangStore = useMultilangStore();
  const uiStore = useUIStore();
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
      return acceptTerms();
    }
    showAcceptTermsPopup();
  }
  async function acceptTerms() {
    const country = multilangStore.getUserGeo;
    const extraFields = options.getAcceptTermsExtraFields?.() || {};
    const response = await updateAuthDetailsProviders({
      user: {
        terms_acceptance: true,
        ...isUserCountryFieldMissing.value ? { country } : {},
        ...extraFields
      }
    });
    if (response?.status === 201) {
      await options.onTermsAccepted?.();
    }
    return response;
  }
  function showAcceptTermsPopup() {
    uiStore.setShowModal({
      name: "modal-support",
      component: supportPopup,
      mobileFriendly: true,
      blockCloseOverlay: true,
      fullScreenMobile: true,
      props: {
        acceptHandler: acceptTerms
      }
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
