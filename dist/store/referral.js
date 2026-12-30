import { defineStore } from "pinia";
import { ref } from "vue";
const useReferral = defineStore("referral", () => {
  const referralCodes = ref([]);
  const referralStatistic = ref({
    total_invited: 0,
    total_claimed: 0
  });
  function setReferralCodes(codes) {
    referralCodes.value = codes;
  }
  function setStatistics(stats) {
    referralStatistic.value = { ...referralStatistic.value, ...stats };
  }
  function addReferralCode(code) {
    referralCodes.value.push(code);
  }
  return {
    referralCodes,
    referralStatistic,
    setReferralCodes,
    setStatistics,
    addReferralCode
  };
});
export {
  useReferral
};
//# sourceMappingURL=referral.js.map
