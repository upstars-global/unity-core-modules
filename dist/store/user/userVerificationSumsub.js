import { defineStore } from "pinia";
import { ref, computed } from "vue";
const useUserVerificationSumsub = defineStore("UserVerificationSumsub", () => {
  const accessToken = ref("");
  const verificationStatus = ref(null);
  const isStatusLoading = ref(false);
  const statusError = ref(null);
  function setAccessToken(token) {
    accessToken.value = token;
  }
  function setVerificationStatus(status) {
    verificationStatus.value = status;
    statusError.value = null;
  }
  function setStatusLoading(loading) {
    isStatusLoading.value = loading;
  }
  function setStatusError(error) {
    statusError.value = error;
  }
  function clearVerificationStatus() {
    verificationStatus.value = null;
    statusError.value = null;
  }
  const getReviewStatus = computed(() => verificationStatus.value?.reviewStatus ?? null);
  const getReviewResult = computed(() => verificationStatus.value?.reviewResult ?? null);
  const getDocsStatus = computed(() => verificationStatus.value?.docsStatus ?? null);
  const isPending = computed(() => {
    const status = getReviewStatus.value;
    return status === "pending" || status === "queued" || status === "prechecked" || status === "onHold";
  });
  const isRejected = computed(() => {
    return getReviewStatus.value === "completed" && getReviewResult.value?.reviewAnswer === "RED";
  });
  const isApproved = computed(() => {
    return getReviewStatus.value === "completed" && getReviewResult.value?.reviewAnswer === "GREEN";
  });
  const canRetry = computed(() => {
    return isRejected.value && getReviewResult.value?.reviewRejectType === "RETRY";
  });
  const isFinalReject = computed(() => {
    return isRejected.value && getReviewResult.value?.reviewRejectType === "FINAL";
  });
  const getModerationComment = computed(() => {
    return getReviewResult.value?.moderationComment ?? null;
  });
  return {
    accessToken,
    setAccessToken,
    verificationStatus,
    isStatusLoading,
    statusError,
    setVerificationStatus,
    setStatusLoading,
    setStatusError,
    clearVerificationStatus,
    getReviewStatus,
    getReviewResult,
    getDocsStatus,
    isPending,
    isRejected,
    isApproved,
    canRetry,
    isFinalReject,
    getModerationComment
  };
});
export {
  useUserVerificationSumsub
};
//# sourceMappingURL=userVerificationSumsub.js.map
