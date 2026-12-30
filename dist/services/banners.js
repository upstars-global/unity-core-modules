import { storeToRefs } from "pinia";
import { isExistData } from "../helpers/isExistData.js";
import { useBannerStore } from "../store/banners.js";
import { useMultilangStore } from "../store/multilang.js";
import { loadBannersConfigReq } from "./api/requests/banners.js";
async function loadBanners() {
  const bannersStore = useBannerStore();
  const { getUserLocale } = storeToRefs(useMultilangStore());
  if (isExistData(bannersStore.banners)) {
    return;
  }
  const config = await loadBannersConfigReq(getUserLocale.value);
  if (config) {
    bannersStore.setBanners(config.banners);
  }
}
export {
  loadBanners
};
//# sourceMappingURL=banners.js.map
