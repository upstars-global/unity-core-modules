import { defineStore } from "pinia";
import { ref } from "vue";
const useUserSecurity = defineStore("userSecurity", () => {
  const userActiveSessions = ref([]);
  const twoFactorData = ref({});
  function setUserActiveSessions(sessions) {
    userActiveSessions.value = sessions;
  }
  function setTwoFactorData(data) {
    twoFactorData.value = data;
  }
  return {
    userActiveSessions,
    setUserActiveSessions,
    twoFactorData,
    setTwoFactorData
  };
});
export {
  useUserSecurity
};
//# sourceMappingURL=userSecurity.js.map
