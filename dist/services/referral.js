import { storeToRefs } from "pinia";
import { useReferral } from "../store/referral.js";
import { useUserInfo } from "../store/user/userInfo.js";
import { claimReferralCodeReq, ClaimReferralCodeError, createReferralCodeReq, CreateReferralCodeError, loadReferralCodesReq, LoadReferralCodesError } from "./api/requests/referral.js";
async function loadReferralCodes() {
  const referralStore = useReferral();
  const { getUserCurrency } = storeToRefs(useUserInfo());
  try {
    const referralCodesResponse = await loadReferralCodesReq(getUserCurrency.value);
    referralStore.setReferralCodes(referralCodesResponse.referral_codes);
    referralStore.setStatistics(referralCodesResponse.aggregated_data);
    return { ok: true };
  } catch (error) {
    if (error instanceof LoadReferralCodesError) {
      return { ok: false, code: error.code };
    }
    return { ok: false, code: "unknown_error" };
  }
}
async function createReferralCode(code) {
  const referralStore = useReferral();
  try {
    const newCode = await createReferralCodeReq(code);
    referralStore.addReferralCode(newCode);
    return { ok: true };
  } catch (error) {
    if (error instanceof CreateReferralCodeError) {
      return { ok: false, code: error.code };
    }
    return { ok: false, code: "unknown_error" };
  }
}
async function claimReferralCode(code) {
  try {
    await claimReferralCodeReq(code);
    await loadReferralCodes();
    return { ok: true };
  } catch (error) {
    if (error instanceof ClaimReferralCodeError) {
      return { ok: false, code: error.code };
    }
    return { ok: false, code: "unknown_error" };
  }
}
export {
  claimReferralCode,
  createReferralCode,
  loadReferralCodes
};
//# sourceMappingURL=referral.js.map
