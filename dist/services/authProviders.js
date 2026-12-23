import { isExistData } from "../helpers/isExistData.js";
import { useAuthProvidersStore } from "../store/authProviders.js";
import { disconnectAuthProviderReq, getAuthProvidersReq, getUserAuthProvidersReq } from "./api/requests/player.js";
async function loadAuthProviders() {
  const authProvidersStore = useAuthProvidersStore();
  if (isExistData(authProvidersStore.authProviders)) {
    return;
  }
  const data = await getAuthProvidersReq();
  if (data) {
    authProvidersStore.setAuthProviders(data);
  }
}
async function loadUserAuthProviders() {
  const authProvidersStore = useAuthProvidersStore();
  if (isExistData(authProvidersStore.userAuthProviders)) {
    return;
  }
  const data = await getUserAuthProvidersReq();
  authProvidersStore.setUserAuthProvidersLoadedStatus(true);
  if (data) {
    authProvidersStore.setUserAuthProviders(data);
  }
}
async function disconnectAuthProvider(id) {
  const { clearState } = useAuthProvidersStore();
  const data = await disconnectAuthProviderReq(id);
  if (data?.status === 200) {
    clearState();
  }
}
export {
  disconnectAuthProvider,
  loadAuthProviders,
  loadUserAuthProviders
};
//# sourceMappingURL=authProviders.js.map
