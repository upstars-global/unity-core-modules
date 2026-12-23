import { storeToRefs } from "pinia";
import { isExistData } from "../helpers/isExistData.js";
import { useManagePages } from "../store/useManagePages.js";
import { loadManagePagesConfigReq } from "./api/requests/managePages.js";
async function loadPagesConfig() {
  const managePagesStore = useManagePages();
  const { pageConfiguration } = storeToRefs(managePagesStore);
  if (isExistData(pageConfiguration.value)) {
    return;
  }
  const pageConfigurationResponse = await loadManagePagesConfigReq();
  if (!pageConfigurationResponse) {
    return;
  }
  managePagesStore.setPageConfiguration(pageConfigurationResponse);
}
export {
  loadPagesConfig
};
//# sourceMappingURL=managePages.js.map
