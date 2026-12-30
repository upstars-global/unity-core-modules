import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function activeCouponReq(code) {
  try {
    const { data } = await http().post(
      "/api/v2/bonuses/promo-code",
      { code },
      {
        headers: {
          "X-Api-Target": "sport"
        }
      }
    );
    return data;
  } catch (err) {
    log.error("ACTIVE_COUPON_ERROR", err);
    throw err;
  }
}
export {
  activeCouponReq
};
//# sourceMappingURL=couponePromoCodes.js.map
