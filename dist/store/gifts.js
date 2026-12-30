import { defineStore, storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { STATUSES_LOST_GIFT } from "../consts/gifts.js";
import { currencyView } from "../helpers/currencyHelper.js";
import { useUserInfo } from "./user/userInfo.js";
import { useUserStatuses } from "./user/userStatuses.js";
const useGiftsStore = defineStore("giftsStore", () => {
  const userStatuses = useUserStatuses();
  const userInfo = useUserInfo();
  const isLoadingGiftData = ref(false);
  const gifts = ref([]);
  const disabledBonuses = ref([]);
  const modifyGiftsConfig = ref([]);
  const additionalGifts = ref({});
  const depositGiftsAll = ref([]);
  const activeDepositGift = ref(null);
  const registrationGiftsAll = ref([]);
  const fsGiftsAll = ref([]);
  const dailyBonusConfig = ref();
  const depositInsuranceGift = ref();
  const getDepositInsuranceGift = computed(() => depositInsuranceGift.value);
  const fsGifts = computed(() => {
    return fsGiftsAll.value.filter((giftFs) => {
      return !["finished", "canceled", "expired"].includes(giftFs.stage);
    });
  });
  const giftsActual = computed(() => {
    return gifts.value.filter((gift) => {
      return !STATUSES_LOST_GIFT.includes(gift.stage);
    });
  });
  const giftsLost = computed(() => {
    return gifts.value.filter((gift) => {
      return STATUSES_LOST_GIFT.includes(gift.stage);
    });
  });
  const depositGifts = computed(() => {
    const localGifts = depositGiftsAll.value.filter((gift) => {
      return gift.bonuses?.[0]?.type;
    });
    if (additionalGift.value) {
      localGifts.push(additionalGift.value);
    }
    return localGifts;
  });
  const additionalGift = computed(() => {
    if (!userInfo.getUserInfo.can_issue_bonuses || userInfo.getUserInfo.deposit_bonus_code || userStatuses.isMultiAccount) {
      return;
    }
    const [, gift] = Object.entries(additionalGifts.value).find(([key]) => {
      return userStatuses.getUserGroups.includes(Number(key));
    }) || [];
    return gift;
  });
  const giftsAll = computed(() => {
    const allData = [
      ...depositGifts.value,
      ...fsGifts.value,
      ...giftsActual.value,
      ...registrationGiftsAll.value
    ];
    modifyGiftsConfig.value.forEach((modifyGift) => {
      allData.forEach((item, index) => {
        if (modifyGift?.group_keys?.includes(String(item.id)) || modifyGift?.group_keys?.includes(String(item.group_key))) {
          allData[index].cmsData = modifyGift;
        }
      });
    });
    return allData;
  });
  const giftsNew = computed(() => {
    return giftsAll.value.filter((gift) => {
      return "activatable" in gift && gift.activatable_until && gift.activatable || !("amount_wager_cents" in gift);
    });
  });
  const giftsActive = computed(() => {
    return giftsAll.value.filter((gift) => {
      return !giftsNew.value.some((giftNew) => {
        return giftNew.id === gift.id;
      });
    });
  });
  const giftsCounter = computed(() => {
    return giftsAll.value.length;
  });
  const activeDepositGiftGroupID = computed(() => {
    if (activeDepositGift.value) {
      return getDepositGiftGroupID(activeDepositGift.value);
    }
    return null;
  });
  const activeDepositGiftMinDep = computed(() => {
    const { getUserCurrency } = storeToRefs(useUserInfo());
    const { getSubunitsToUnitsByCode } = useUserInfo();
    if (!activeDepositGift.value?.id) {
      return 0;
    }
    const isLootbox = activeDepositGift.value.bonuses[0]?.type === "random" && activeDepositGift.value.bonuses[0].boxes;
    let bonuses;
    if (isLootbox) {
      const boxes = activeDepositGift.value.bonuses[0].boxes;
      bonuses = boxes?.[boxes.length - 1].bonuses[0];
    } else {
      bonuses = activeDepositGift.value.bonuses[0];
    }
    const attr = bonuses?.conditions.find((item) => {
      return item.field === "amount" && item.type === "min";
    });
    if (attr) {
      const valueAttr = attr.value.find((item) => {
        return item.currency === getUserCurrency.value;
      });
      if (valueAttr) {
        return currencyView(
          // @ts-expect-error -- TS2339: Property 'amount_cents' does not exist on type 'string | { currency: string; amount_cents: number; }'.
          valueAttr.amount_cents,
          // @ts-expect-error -- TS2339: Property 'currency' does not exist on type 'string | { currency: string; amount_cents: number; }'.
          valueAttr.currency,
          null,
          // @ts-expect-error -- TS2339: Property 'currency' does not exist on type 'string | { currency: string; amount_cents: number; }'.
          getSubunitsToUnitsByCode(valueAttr.currency),
          8,
          false
        );
      }
    }
    return 0;
  });
  const giftMatchInUserGroup = computed(() => {
    return depositGifts.value.find((gift) => {
      if (userStatuses.getUserGroups.includes(getDepositGiftGroupID(gift))) {
        return gift;
      }
    });
  });
  const giftMatchInUserGroupID = computed(() => {
    if (giftMatchInUserGroup.value) {
      return getDepositGiftGroupID(giftMatchInUserGroup.value);
    }
    return null;
  });
  function getDepositGiftGroupID(gift) {
    const conditionId = gift?.bonuses?.[0]?.conditions?.find((condition) => condition.field === "groups")?.value?.find((item) => String(item).includes("pick:"));
    return conditionId || null;
  }
  function setActiveDepositGift(value) {
    activeDepositGift.value = value;
  }
  function setGiftsLoading(value) {
    isLoadingGiftData.value = value;
  }
  function setGifts(value) {
    gifts.value = value;
  }
  function setDisabledBonuses(value) {
    disabledBonuses.value = value;
  }
  function setModifyGiftsConfig(value) {
    modifyGiftsConfig.value = value;
  }
  function setAdditionalGifts(value) {
    additionalGifts.value = value;
  }
  function setDepositGiftsAll(value) {
    depositGiftsAll.value = value;
  }
  function setRegistrationGiftsAll(value) {
    registrationGiftsAll.value = value;
  }
  function setFSGiftsAll(value) {
    fsGiftsAll.value = value;
  }
  function setDepositInsuranceGift(data) {
    depositInsuranceGift.value = data;
  }
  function giftsStoreClear() {
    gifts.value = [];
    depositGiftsAll.value = [];
    registrationGiftsAll.value = [];
    fsGiftsAll.value = [];
    depositInsuranceGift.value = void 0;
  }
  function setDailyBonusConfig(value) {
    dailyBonusConfig.value = value;
  }
  return {
    giftsAll,
    giftsCounter,
    gifts,
    giftsActual,
    giftsLost,
    giftsNew,
    giftsActive,
    dailyBonusConfig,
    setGifts,
    setAdditionalGifts,
    setDepositGiftsAll,
    setRegistrationGiftsAll,
    setFSGiftsAll,
    registrationGiftsAll,
    depositGiftsAll,
    depositGifts,
    fsGiftsAll,
    fsGifts,
    giftsStoreClear,
    depositInsuranceGift,
    getDepositInsuranceGift,
    setDepositInsuranceGift,
    disabledBonuses,
    setDisabledBonuses,
    modifyGiftsConfig,
    setModifyGiftsConfig,
    isLoadingGiftData,
    setGiftsLoading,
    setDailyBonusConfig,
    activeDepositGift,
    activeDepositGiftGroupID,
    activeDepositGiftMinDep,
    giftMatchInUserGroup,
    giftMatchInUserGroupID,
    getDepositGiftGroupID,
    setActiveDepositGift
  };
});
export {
  useGiftsStore
};
//# sourceMappingURL=gifts.js.map
