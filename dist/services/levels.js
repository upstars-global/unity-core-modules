import { isExistData } from "../helpers/isExistData.js";
import { useLevelsStore } from "../store/levels/levelsStore.js";
import { loadAllStatuses } from "./api/requests/statuses.js";
async function loadLevelsData() {
  const levelsStore = useLevelsStore();
  if (isExistData(levelsStore.levels) && isExistData(levelsStore.groups)) {
    return;
  }
  const statuses = await loadAllStatuses();
  if (!statuses) {
    return;
  }
  levelsStore.setLevelsData(statuses);
}
export {
  loadLevelsData
};
//# sourceMappingURL=levels.js.map
