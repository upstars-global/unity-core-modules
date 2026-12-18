import { defineStore, storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { getUnityConfig } from "../core/registry.js";
import { useRootStore } from "./root.js";
import { useUserInfo } from "./user/userInfo.js";
const useLogoStore = defineStore("logoStore", () => {
  const logoConfig = ref();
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
  function setLogoConfig(config) {
    logoConfig.value = config;
  }
  return {
    getLogoSrc,
    logoConfig,
    getMobileLogoSrc,
    getFullLogoSrc,
    setLogoConfig
  };
});
export {
  useLogoStore
};
//# sourceMappingURL=logoStore.js.map
