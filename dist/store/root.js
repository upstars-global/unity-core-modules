import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { isIOSUserAgent, isAndroidUserAgent, getBrowserName } from "../helpers/platformHelpers.js";
const useRootStore = defineStore("rootStore", () => {
  const platform = ref(null);
  const gamePage = ref(false);
  const isMobile = computed(() => platform.value && platform.value.isMobile);
  const isGamePage = computed(() => gamePage.value);
  const transitionName = computed(() => platform.value && platform.value.transitionName);
  const getPlatform = computed(() => platform.value);
  const isIOSPlatform = computed(() => {
    return isIOSUserAgent(platform.value?.userAgentHints);
  });
  const isAndroidPlatform = computed(() => {
    return isAndroidUserAgent(platform.value?.userAgentHints);
  });
  const getBrowser = computed(() => {
    return getBrowserName(platform.value?.userAgentHints);
  });
  const setGamePage = (data) => {
    gamePage.value = data;
  };
  const setPlatform = (data) => {
    platform.value = data;
  };
  return {
    platform,
    gamePage,
    isMobile,
    isGamePage,
    transitionName,
    getPlatform,
    isAndroidPlatform,
    isIOSPlatform,
    getBrowser,
    setGamePage,
    setPlatform
  };
});
export {
  useRootStore
};
//# sourceMappingURL=root.js.map
