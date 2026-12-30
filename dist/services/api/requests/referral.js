import { log } from "../../../controllers/Logger.js";
import { http, isHttpError } from "../http.js";
class CreateReferralCodeError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
    this.name = "CreateReferralCodeError";
  }
}
class LoadReferralCodesError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
    this.name = "LoadReferralCodesError";
  }
}
class ClaimReferralCodeError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
    this.name = "ClaimReferralCodeError";
  }
}
async function loadReferralCodesReq(currency) {
  try {
    const { data } = await http().get("/api/player/referral_system/list", {
      params: { currency }
    });
    return data;
  } catch (error) {
    if (isHttpError(error) && error.response?.status === 422) {
      const errorData = error.response.data;
      const errorCode = errorData?.errors?.ref_code;
      if (errorCode) {
        throw new LoadReferralCodesError(errorCode);
      }
    }
    log.error("LOAD_REFERRAL_CODES_ERROR", error);
    throw error;
  }
}
async function createReferralCodeReq(code) {
  try {
    const { data } = await http().post("/api/player/referral_system", { ref_code: code });
    return data;
  } catch (error) {
    if (isHttpError(error) && error.response?.status === 422) {
      const errorData = error.response.data;
      const errorCode = errorData?.errors?.ref_code;
      if (errorCode) {
        throw new CreateReferralCodeError(errorCode);
      }
    }
    log.error("CREATE_REFERRAL_CODE_ERROR", error);
    throw error;
  }
}
async function claimReferralCodeReq(code) {
  try {
    await http().post("/api/player/referral_system/claim", { ref_code: code });
  } catch (error) {
    if (isHttpError(error) && error.response?.status === 422) {
      const errorData = error.response.data;
      const errorCode = errorData?.errors?.ref_code;
      if (errorCode) {
        throw new ClaimReferralCodeError(errorCode);
      }
    }
    log.error("CLAIM_REFERRAL_CODE_ERROR", error);
    throw error;
  }
}
export {
  ClaimReferralCodeError,
  CreateReferralCodeError,
  LoadReferralCodesError,
  claimReferralCodeReq,
  createReferralCodeReq,
  loadReferralCodesReq
};
//# sourceMappingURL=referral.js.map
