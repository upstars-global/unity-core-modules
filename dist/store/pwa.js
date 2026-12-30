import { defineStore } from "pinia";
import { ref } from "vue";
import { isServer } from "../helpers/ssrHelpers.js";
const usePWA = defineStore("pwa", () => {
  const deferredPWAPrompt = ref(null);
  const showPwaInfo = ref(true);
  const isPWA = ref(false);
  function setDeferredPWAPrompt(event) {
    deferredPWAPrompt.value = event;
  }
  function setShowPwaInfo(value) {
    showPwaInfo.value = value;
  }
  function setIsPWA(value) {
    if (!isServer) {
      isPWA.value = value ?? window.matchMedia("(display-mode: standalone)").matches;
    }
  }
  return {
    isPWA,
    deferredPWAPrompt,
    showPwaInfo,
    setDeferredPWAPrompt,
    setShowPwaInfo,
    setIsPWA
  };
});
export {
  usePWA
};
//# sourceMappingURL=pwa.js.map
