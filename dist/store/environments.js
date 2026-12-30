import { defineStore } from "pinia";
import { ref, computed } from "vue";
const PRODUCTION_ENV = "production";
const useEnvironments = defineStore("environments", () => {
  const version = ref("");
  const useMocker = ref(false);
  const baseUrl = ref("/");
  const environment = ref("production");
  const hostMetaPrefix = ref("");
  const getEnvironments = computed(() => {
    return {
      version: version.value,
      useMocker: useMocker.value,
      baseUrl: baseUrl.value,
      environment: environment.value,
      hostMetaPrefix: hostMetaPrefix.value
    };
  });
  const isProduction = computed(() => {
    return environment.value === PRODUCTION_ENV;
  });
  return {
    getEnvironments,
    baseUrl,
    useMocker,
    environment,
    version,
    isProduction
  };
});
export {
  useEnvironments
};
//# sourceMappingURL=environments.js.map
