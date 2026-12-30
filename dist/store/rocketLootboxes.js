import { defineStore, storeToRefs } from "pinia";
import { computed } from "vue";
import "../helpers/dayjs.js";
import { Mode, EnumLootboxState } from "../models/enums/lootboxes.js";
import { useCMS } from "./CMS.js";
import { useLootboxesStore } from "./lootboxes.js";
import dayjs from "dayjs";
const useRocketLootboxesStore = defineStore("rocketLootboxes", () => {
  const lootboxesStore = useLootboxesStore();
  const { lootboxesList } = storeToRefs(lootboxesStore);
  const { currentStaticPage } = storeToRefs(useCMS());
  function isLootboxValid({ created_at, stage }) {
    const used = stage === EnumLootboxState.activated;
    const expired = stage === EnumLootboxState.expired;
    const sameDay = dayjs().isSame(dayjs(created_at), "day");
    return !expired && (used && sameDay || !used);
  }
  const validLootboxes = computed(() => lootboxesList.value.filter(isLootboxValid));
  function isItemWithPrize(lootboxItem) {
    return lootboxItem.prize;
  }
  function createModeLootbox(acc, mode) {
    const modeLootbox = validLootboxes.value.find(({ group_key }) => group_key === mode);
    acc[mode] = {
      type: mode,
      id: modeLootbox?.id,
      available: modeLootbox?.stage === EnumLootboxState.issued,
      used: modeLootbox?.stage === EnumLootboxState.activated,
      validUntil: modeLootbox?.valid_until,
      createdAt: modeLootbox?.created_at,
      prize: modeLootbox?.items.find(isItemWithPrize),
      items: modeLootbox?.items || []
    };
    return acc;
  }
  const lootboxes = computed(() => Object.values(Mode).reduce(createModeLootbox, {}));
  const notUsedLootboxes = computed(() => Object.values(lootboxes.value).filter(({ used }) => !used));
  const skin = computed(() => {
    return currentStaticPage.value?.meta.json.skin || {};
  });
  return {
    lootboxes,
    notUsedLootboxes,
    skin
  };
});
export {
  useRocketLootboxesStore
};
//# sourceMappingURL=rocketLootboxes.js.map
