import { TYPE_GIFT_DEPOSIT, TYPE_GIFT_FS, TYPE_GIFT_BONUS, TYPE_GIFT_REGISTRATION, STATUSES_GIFT_ISSUED } from "../consts/gifts.js";
import { log } from "../controllers/Logger.js";
import { useGiftsStore } from "../store/gifts.js";
import { loadAdditionalDepositGiftsConfigReq, loadDailyBonusConfigReq, loadDisabledBonusesConfigReq, loadModifyGiftsConfigReq } from "./api/requests/configs.js";
import { activateBonusesReq, activateFreespinsReq, cancelBonusesReq, cancelFreespinsReq, cancelInfoBonusesReq, getDepositBonusesReq, getPlayerFreespinsReq, getPlayerBonusesReq, getRegistrationBonusesReq } from "./api/requests/gifts.js";
function preparingGiftData(giftsCollection, type) {
  return giftsCollection.map((giftItem) => {
    return {
      ...giftItem,
      type
    };
  });
}
function preparingGiftOther(giftsCollection, type) {
  return giftsCollection.map((giftItem) => {
    return {
      ...giftItem,
      type,
      title: giftItem.bonuses[0].title
    };
  });
}
function filterActiveGifts(gifts, disabledGifts) {
  return disabledGifts.length ? (
    // @ts-expect-error -- TS2345: Argument of type 'string | undefined' is not assignable to parameter of type 'string'.
    gifts.filter((gift) => !(disabledGifts.includes(gift.group_key) && gift.stage === STATUSES_GIFT_ISSUED))
  ) : gifts;
}
async function loadGiftsData() {
  const giftsStore = useGiftsStore();
  if (giftsStore.isLoadingGiftData) {
    return giftsStore.gifts;
  }
  giftsStore.setGiftsLoading(true);
  try {
    const [data] = await Promise.all([
      getPlayerBonusesReq(),
      loadDisabledBonuses()
    ]);
    const prepareGiftsData = preparingGiftData(data, TYPE_GIFT_BONUS);
    const activeGifts = filterActiveGifts(prepareGiftsData, giftsStore.disabledBonuses);
    giftsStore.setGifts(activeGifts);
    return prepareGiftsData;
  } catch (err) {
    giftsStore.setGiftsLoading(false);
    log.error("LOAD_GIFTS_DATA", err);
    throw err;
  } finally {
    giftsStore.setGiftsLoading(false);
  }
}
async function loadDisabledBonuses() {
  const giftsStore = useGiftsStore();
  const data = await loadDisabledBonusesConfigReq();
  giftsStore.setDisabledBonuses(data?.group_keys || []);
}
async function loadModifyGiftsConfig() {
  const giftsStore = useGiftsStore();
  const data = await loadModifyGiftsConfigReq();
  giftsStore.setModifyGiftsConfig(data || []);
}
async function loadAdditionalDepositGifts() {
  try {
    const giftsStore = useGiftsStore();
    const data = await loadAdditionalDepositGiftsConfigReq();
    giftsStore.setAdditionalGifts(data || []);
  } catch (err) {
    log.error("ERROR_LOAD_ADDITIONAL_GIFT_FILE", err);
    throw err;
  }
}
async function loadDepositGiftsData() {
  try {
    const giftsStore = useGiftsStore();
    const data = await getDepositBonusesReq();
    const prepareGiftsData = preparingGiftOther(data, TYPE_GIFT_DEPOSIT);
    giftsStore.setDepositGiftsAll(prepareGiftsData);
  } catch (err) {
    log.error("LOAD_DEPOSIT_GIFTS_DATA", err);
    throw err;
  }
}
async function loadRegistrationGiftsData() {
  try {
    const giftsStore = useGiftsStore();
    const data = await getRegistrationBonusesReq();
    const prepareRegistrationGifts = preparingGiftOther(data, TYPE_GIFT_REGISTRATION);
    giftsStore.setRegistrationGiftsAll(prepareRegistrationGifts);
  } catch (err) {
    log.error("LOAD_REGISTRATION_GIFTS_DATA", err);
    throw err;
  }
}
async function loadFSGiftsData() {
  try {
    const giftsStore = useGiftsStore();
    const data = await getPlayerFreespinsReq();
    const prepareFSGiftsData = preparingGiftData(data, TYPE_GIFT_FS);
    giftsStore.setFSGiftsAll(prepareFSGiftsData);
  } catch (err) {
    log.error("LOAD_FS_GIFTS_DATA", err);
    throw err;
  }
}
async function cancelsFreespins(id) {
  try {
    await cancelFreespinsReq(id);
    return loadFSGiftsData();
  } catch (err) {
    log.error("CANCELS_FREESPINS", err);
  }
}
function activationFreespins(id) {
  try {
    return activateFreespinsReq(id);
  } catch (err) {
    log.error("ACTIVATION_FREESPINS", err);
  }
}
async function cancelsBonus(id) {
  try {
    await cancelBonusesReq(id);
    loadGiftsData();
  } catch (err) {
    log.error("CANCELS_BONUS", err);
  }
}
async function activationBonus(id) {
  try {
    await activateBonusesReq(id);
    loadGiftsData();
  } catch (err) {
    log.error("ACTIVATION_BONUS", err);
  }
}
async function loadDailyBonusConfig() {
  try {
    const giftsStore = useGiftsStore();
    const data = await loadDailyBonusConfigReq();
    giftsStore.setDailyBonusConfig(data);
  } catch (err) {
    log.error("LOAD_DAILY_BONUS_CONFIG", err);
  }
}
async function loadCancelInfo(id) {
  try {
    const { data } = await cancelInfoBonusesReq(id);
    return data;
  } catch (err) {
    log.error("LOAD_CANCEL_INFO", err);
  }
}
export {
  activationBonus,
  activationFreespins,
  cancelsBonus,
  cancelsFreespins,
  loadAdditionalDepositGifts,
  loadCancelInfo,
  loadDailyBonusConfig,
  loadDepositGiftsData,
  loadDisabledBonuses,
  loadFSGiftsData,
  loadGiftsData,
  loadModifyGiftsConfig,
  loadRegistrationGiftsData
};
//# sourceMappingURL=gifts.js.map
