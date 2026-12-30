import { storeToRefs } from "pinia";
import { isExistData } from "../helpers/isExistData.js";
import { CompPointRatesTypes } from "../models/enums/compPoints.js";
import { useLootboxesStore } from "../store/lootboxes.js";
import { useUserInfo } from "../store/user/userInfo.js";
import { loadPageContentFromCmsReq } from "./api/requests/CMS.js";
import { loadCompPointRateBySlug } from "./api/requests/compPoints.js";
import { getLootboxesReq, loadMockLootboxWheelSegmentsConfigs, loadMockLootboxWheelConfigs, activateLootboxReq } from "./api/requests/lootbox.js";
async function loadLootboxesList({ reload } = {}) {
  const { lootboxesList } = storeToRefs(useLootboxesStore());
  if (!reload && lootboxesList.value.length) {
    return;
  }
  const data = await getLootboxesReq();
  if (data) {
    lootboxesList.value = data;
  }
}
function loadPrizeOfLootbox(id) {
  return activateLootboxReq(id);
}
async function loadMockWheel() {
  const lootboxesStore = useLootboxesStore();
  if (isExistData(lootboxesStore.mockSectionsWheelConfigs)) {
    return;
  }
  const fileMockSectionsWheel = await loadMockLootboxWheelConfigs();
  if (fileMockSectionsWheel) {
    lootboxesStore.setMockSectionsWheelConfigs(fileMockSectionsWheel);
  }
}
async function loadMockSegmentsWheel() {
  const lootboxesStore = useLootboxesStore();
  if (isExistData(lootboxesStore.mockSectionsWheelSegmentConfigs)) {
    return;
  }
  const fileMockSectionsWheel = await loadMockLootboxWheelSegmentsConfigs();
  if (fileMockSectionsWheel) {
    lootboxesStore.setMockSectionsWheelSegmentConfigs(fileMockSectionsWheel);
  }
}
async function loadPageContentFormCMS() {
  const lootboxesStore = useLootboxesStore();
  const { userGroupForWheel } = storeToRefs(lootboxesStore);
  const pageContent = await loadPageContentFromCmsReq(userGroupForWheel.value || "");
  if (pageContent) {
    lootboxesStore.setPageContentByGroup(pageContent);
  }
}
async function loadPageContentFormCMSBySlug(slug) {
  const lootboxesStore = useLootboxesStore();
  const pageContent = await loadPageContentFromCmsReq(slug);
  if (pageContent) {
    lootboxesStore.setPageContentByGroup(pageContent);
  }
}
async function loadRedeemableSpinInfo() {
  const { getIsLogged } = storeToRefs(useUserInfo());
  const lootboxesStore = useLootboxesStore();
  if (getIsLogged.value) {
    const rates = await loadCompPointRateBySlug(CompPointRatesTypes.LOOTBOXES);
    lootboxesStore.setRedeemableSpinInfo(rates?.find((item) => item.bonus_title?.includes("manual_wheel")));
  }
}
export {
  loadLootboxesList,
  loadMockSegmentsWheel,
  loadMockWheel,
  loadPageContentFormCMS,
  loadPageContentFormCMSBySlug,
  loadPrizeOfLootbox,
  loadRedeemableSpinInfo
};
//# sourceMappingURL=lootboxes.js.map
