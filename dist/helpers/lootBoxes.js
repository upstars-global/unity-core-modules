import { EnumLootboxState } from "../models/enums/lootboxes.js";
const MART_WHEEL_GROUP_KEY = "manual_wheel";
const DEPOSIT_WHEEL_GROUP_KEY = "wheel";
function filterIssuedLootBoxes(list) {
  if (!Array.isArray(list)) {
    return [];
  }
  return list.filter(({ stage, group_key }) => {
    return stage === EnumLootboxState.issued && (group_key.startsWith(MART_WHEEL_GROUP_KEY) || group_key.startsWith(DEPOSIT_WHEEL_GROUP_KEY));
  });
}
export {
  DEPOSIT_WHEEL_GROUP_KEY,
  MART_WHEEL_GROUP_KEY,
  filterIssuedLootBoxes
};
//# sourceMappingURL=lootBoxes.js.map
