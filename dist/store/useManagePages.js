import { defineStore, storeToRefs } from "pinia";
import { ref } from "vue";
import { useUserStatuses } from "./user/userStatuses.js";
const useManagePages = defineStore("managePages", () => {
  const { isUserTester } = storeToRefs(useUserStatuses());
  const pageConfiguration = ref();
  function isEnablePageBySlug(slug) {
    if (isUserTester.value) {
      return isUserTester.value;
    }
    return pageConfiguration.value && pageConfiguration.value[slug] || false;
  }
  function setPageConfiguration(config) {
    pageConfiguration.value = config;
  }
  return {
    pageConfiguration,
    isEnablePageBySlug,
    setPageConfiguration
  };
});
export {
  useManagePages
};
//# sourceMappingURL=useManagePages.js.map
