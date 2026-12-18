import { computed, defineAsyncComponent } from "vue";

import { getUnityAdapter } from "../core/registry";
import { updateAuthDetailsProviders } from "../services/user";
import { useMultilangStore } from "../store/multilang";
import { useUserInfo } from "../store/user/userInfo";
import { log } from "./Logger";

const supportPopup = defineAsyncComponent(() => getUnityAdapter("supportPopup"));

export function useUserTermsAcceptingPopup() {
    const userInfoStore = useUserInfo();
    const multilangStore = useMultilangStore();


    const isUserTermsAccepted = computed(() => {
        return userInfoStore.getUserInfo.auth_fields_missed?.includes("terms_acceptance");
    }); // can be renamed after refactoring king

    const isUserTermsNotAccepted = isUserTermsAccepted; // for naming consistency

    const isUserCountryFieldMissing = computed(() => {
        return userInfoStore.getUserInfo.auth_fields_missed?.includes("country");
    });

    function runShowingTermsPopup(autoAccept: boolean = false) {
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
                ...(isUserCountryFieldMissing.value ? { country } : {}),
            },
        });
    }

    function showAcceptTermsPopup(): void {
        getUnityAdapter("modal")
            .then((modal) => {
                modal.show({
                    name: "modal-support",
                    component: supportPopup,
                    mobileFriendly: true,
                    blockCloseOverlay: true,
                    fullScreenMobile: true,
                    props: {
                        acceptHandler: acceptTerms,
                    },
                });
            })
            .catch((error: unknown) => {
                log.error("SHOW_ACCEPT_TERMS_POPUP_ERROR", error);
            });
    }

    return {
        isUserTermsNotAccepted, // for naming consistency
        isUserTermsAccepted, // can be removed after refactoring king
        runShowingTermsPopup,
        showAcceptTermsPopup,
        acceptTerms,
    };
}
