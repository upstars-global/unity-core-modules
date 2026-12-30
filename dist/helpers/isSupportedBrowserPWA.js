import { storeToRefs } from "pinia";
import { BrowserList } from "../consts/BrowserList.js";
import { useRootStore } from "../store/root.js";
function isSupportedBrowserPWA() {
  const { getBrowser, isIOSPlatform } = storeToRefs(useRootStore());
  return Object.values(BrowserList).some((elem) => {
    if (isIOSPlatform.value && elem === BrowserList.chrome) {
      return false;
    }
    return elem === getBrowser.value;
  });
}
export {
  isSupportedBrowserPWA as default
};
//# sourceMappingURL=isSupportedBrowserPWA.js.map
