import { storeToRefs } from "pinia";
import { isExistData } from "../helpers/isExistData.js";
import { useConfigStore } from "../store/configStore.js";
import { useGamesProviders } from "../store/games/gamesProviders.js";
import { loadDisabledProvidersConfigReq } from "./api/requests/configs.js";
async function loadDisabledGamesProviders() {
  const gamesProviders = useGamesProviders();
  const configStore = useConfigStore();
  const { disabledGamesProviders } = storeToRefs(gamesProviders);
  if (isExistData(disabledGamesProviders.value)) {
    return;
  }
  const data = await loadDisabledProvidersConfigReq();
  if (data) {
    const first20Props = {};
    Object.keys(data).forEach((key) => {
      first20Props[key] = data[key];
    });
    gamesProviders.setDisabledGamesProviders(first20Props);
    configStore.setDisabledGamesProviders(first20Props);
  }
}
export {
  loadDisabledGamesProviders
};
//# sourceMappingURL=providers.js.map
