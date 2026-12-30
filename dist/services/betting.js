import { storeToRefs } from "pinia";
import { WSBettingNotificationName } from "../models/WSnotices.js";
import { useConfigStore } from "../store/configStore.js";
import { useNoticesStore } from "../store/notices.js";
import { loadBetBonusReq } from "./api/requests/lootbox.js";
import { loadWebsocketTokenReq, loadWebsocketAuthorizeReq } from "./api/requests/websocket.js";
async function loadSocketConnection(user_id, locale) {
  const [token, channels] = await Promise.all([
    loadWebsocketTokenReq(),
    loadWebsocketAuthorizeReq(user_id, locale)
  ]);
  return {
    token,
    channels
  };
}
async function addBonusNotificationItem(type, id) {
  const { bettingConfig } = storeToRefs(useConfigStore());
  const { addRealTimeNotification } = useNoticesStore();
  const bonusTypesMap = bettingConfig.value?.bonusTypesMap;
  const bonus = await loadBetBonusReq(bonusTypesMap?.[type] || type, id);
  if (bonus) {
    const payload = {
      data: {
        ...bonus,
        bonusType: type
      }
    };
    addRealTimeNotification(
      // @ts-expect-error -- TS2345: Argument of type '{ data: { bonusType: string; }; }' is not assignable to parameter of type '{ data: INotification & { stage?: GiftState | undefined; }; }'.
      payload,
      WSBettingNotificationName.BONUS_ISSUED
    );
  }
}
export {
  addBonusNotificationItem,
  loadSocketConnection
};
//# sourceMappingURL=betting.js.map
