import { onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { getUnityAdapter } from "../core/registry.js";
import { putUserSubscription } from "../services/user.js";
import { useUserInfo } from "../store/user/userInfo.js";
import { log } from "./Logger.js";
function useGlobalHandler() {
  const userStore = useUserInfo();
  const $useI18n = useI18n();
  async function reqReceivePromo() {
    const { receive_promos } = userStore.getUserSubscriptions;
    const toast = await getUnityAdapter("toast");
    if (receive_promos) {
      toast.show({
        image: "message",
        text: $useI18n.t("NOTIFICATIONS.SUCCESS_ALREADY_SUBSCRIBED_PROMO"),
        id: Date.now(),
        type: "message"
      });
      return;
    }
    try {
      await putUserSubscription({ subscription_params: { receive_promos: true } });
      toast.show({
        text: $useI18n.t("NOTIFICATIONS.SUCCESS_RECAEVED_PROMO"),
        id: Date.now(),
        image: "successfully",
        type: "successfully"
      });
    } catch (err) {
      toast.show({
        type: "warning",
        image: "warning",
        text: $useI18n.t("NOTIFICATIONS.SOMETHING_WENT_WRONG"),
        id: Date.now()
      });
      log.error("REQ_RECEIVE_PROMO_ERROR", err);
    }
  }
  function handlerReceivePromo(event) {
    const target = event.target?.closest("[data-action='subscription-to-promo']");
    if (target) {
      reqReceivePromo();
    }
  }
  onMounted(() => {
    document.addEventListener("click", handlerReceivePromo);
  });
  onBeforeUnmount(() => {
    document.removeEventListener("click", handlerReceivePromo);
  });
}
export {
  useGlobalHandler
};
//# sourceMappingURL=handlerGlobalAttrs.js.map
