import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { AUTH_PROVIDERS_MAP } from "../models/authProviders.js";
const useAuthProvidersStore = defineStore("authProviders", () => {
  const authProviders = ref([]);
  const userAuthProviders = ref([]);
  const userAuthProvidersLoaded = ref(false);
  function setAuthProviders(providers) {
    authProviders.value = providers;
  }
  function setUserAuthProviders(providers) {
    userAuthProviders.value = providers;
  }
  function setUserAuthProvidersLoadedStatus(status) {
    userAuthProvidersLoaded.value = status;
  }
  const clearState = () => {
    userAuthProviders.value = [];
  };
  const getProviderList = computed(() => {
    return authProviders.value.map((provider) => {
      const connectedProvider = userAuthProviders.value.find((userAuthProvider) => userAuthProvider.type === AUTH_PROVIDERS_MAP[provider.name]);
      return {
        ...provider,
        ...connectedProvider || {},
        connected: Boolean(connectedProvider)
      };
    });
  });
  return {
    authProviders,
    userAuthProvidersLoaded,
    setUserAuthProvidersLoadedStatus,
    userAuthProviders,
    setAuthProviders,
    setUserAuthProviders,
    getProviderList,
    clearState
  };
});
export {
  useAuthProvidersStore
};
//# sourceMappingURL=authProviders.js.map
