import { defineStore, storeToRefs } from "pinia";
import { computed, ref } from "vue";

import { getUnityConfig } from "../core/registry";
import { ILogoConfig } from "../services/api/DTO/logo";
import { useRootStore } from "./root";
import { useUserInfo } from "./user/userInfo";

export const useLogoStore = defineStore("logoStore", () => {
    const logoConfig = ref<ILogoConfig>();
    const { getIsLogged } = storeToRefs(useUserInfo());
    const { isMobile } = storeToRefs(useRootStore());

    const getMobileLogoSrc = computed(() => {
        return logoConfig.value?.logoUrl.mobile || getUnityConfig("logo").mobile;
    });
    const getFullLogoSrc = computed(() => {
        return logoConfig.value?.logoUrl.full || getUnityConfig("logo").full;
    });
    const getLogoSrc = computed(() => {
        return getIsLogged.value && isMobile.value ? getMobileLogoSrc.value : getFullLogoSrc.value;
    });

    function setLogoConfig(config: ILogoConfig) {
        logoConfig.value = config;
    }

    return {
        getLogoSrc,
        logoConfig,
        getMobileLogoSrc,
        getFullLogoSrc,
        setLogoConfig,
    };
});
