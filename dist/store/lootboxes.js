import { defineStore, storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { filterIssuedLootBoxes } from "../helpers/lootBoxes.js";
import { useCMS } from "./CMS.js";
import { useUserStatuses } from "./user/userStatuses.js";
const useLootboxesStore = defineStore("lootboxes", () => {
  const lootboxesList = ref([]);
  const fakeIdPrizeWin = ref();
  const pageContentByGroup = ref();
  const mockSectionsWheelConfigs = ref([]);
  const mockSectionsWheelSegmentConfigs = ref({});
  const redeemableSpinInfo = ref();
  const { getUserGroups } = storeToRefs(useUserStatuses());
  const { currentStaticPage } = storeToRefs(useCMS());
  const lootboxListIssued = computed(() => {
    return filterIssuedLootBoxes(lootboxesList.value);
  });
  const countActiveLootbox = computed(() => lootboxListIssued.value.length);
  const userGroupForWheel = computed(() => {
    return Object.keys(mockSectionsWheelSegmentConfigs.value).find((key) => getUserGroups.value.includes(Number(key)));
  });
  const getMockSegmentWheelUser = computed(() => {
    return mockSectionsWheelSegmentConfigs.value[userGroupForWheel.value] || [];
  });
  const getRedeemableSpinInfo = computed(() => {
    return redeemableSpinInfo.value || currentStaticPage.value?.meta?.json.rateInfo;
  });
  function updateLootboxList({ data: newData }) {
    const indexNewData = lootboxesList.value.findIndex((item) => item.id === newData.id);
    if (indexNewData === -1) {
      lootboxesList.value = [newData, ...lootboxesList.value];
    } else {
      lootboxesList.value = lootboxesList.value.map(
        (item, index) => index === indexNewData ? newData : item
      );
    }
  }
  function setMockSectionsWheelConfigs(configs) {
    mockSectionsWheelConfigs.value = configs;
  }
  function setMockSectionsWheelSegmentConfigs(configs) {
    mockSectionsWheelSegmentConfigs.value = configs;
  }
  function setPageContentByGroup(content) {
    pageContentByGroup.value = content;
  }
  function setRedeemableSpinInfo(info) {
    redeemableSpinInfo.value = info;
  }
  function clearLootboxesUserData() {
    lootboxesList.value = [];
  }
  return {
    lootboxesList,
    fakeIdPrizeWin,
    lootboxListIssued,
    countActiveLootbox,
    redeemableSpinInfo,
    userGroupForWheel,
    getMockSegmentWheelUser,
    mockSectionsWheelConfigs,
    mockSectionsWheelSegmentConfigs,
    pageContentByGroup,
    getRedeemableSpinInfo,
    updateLootboxList,
    clearLootboxesUserData,
    setMockSectionsWheelConfigs,
    setMockSectionsWheelSegmentConfigs,
    setPageContentByGroup,
    setRedeemableSpinInfo
  };
});
export {
  useLootboxesStore
};
//# sourceMappingURL=lootboxes.js.map
