import { storeToRefs } from "pinia";
import { isExistData } from "../helpers/isExistData.js";
import { useLogoStore } from "../store/logoStore.js";
import { loadLogoConfigReq } from "./api/requests/logo.js";
async function loadLogoConfig() {
  const logoStore = useLogoStore();
  const { logoConfig } = storeToRefs(logoStore);
  if (isExistData(logoConfig.value)) {
    return;
  }
  const logoConfigResponse = await loadLogoConfigReq();
  if (!logoConfigResponse) {
    return;
  }
  logoStore.setLogoConfig(logoConfigResponse);
}
export {
  loadLogoConfig
};
//# sourceMappingURL=logo.js.map
