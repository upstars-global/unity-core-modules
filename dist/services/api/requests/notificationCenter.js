import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadNotificationCenterSubscriptionReq() {
  try {
    const { data } = await http().get(
      "/api/notification_center/centrifugo/subscription"
    );
    return data;
  } catch (err) {
    log.error("LOAD_NOTIFICATION_CENTER_SUBSCRIPTION_ERROR", err);
  }
}
export {
  loadNotificationCenterSubscriptionReq
};
//# sourceMappingURL=notificationCenter.js.map
