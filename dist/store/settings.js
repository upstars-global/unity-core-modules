import { defineStore } from "pinia";
import { ref } from "vue";
const useSettings = defineStore("settings", () => {
  const apiUrl = ref("/");
  const websocketUrl = ref("/sock");
  const valdemoroSrc = ref("");
  const isCryptoDomain = ref(false);
  const sentryDsn = ref("");
  return {
    apiUrl,
    websocketUrl,
    valdemoroSrc,
    isCryptoDomain,
    sentryDsn
  };
});
export {
  useSettings
};
//# sourceMappingURL=settings.js.map
