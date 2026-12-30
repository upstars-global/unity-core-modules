import { Centrifuge } from "centrifuge";
import { storeToRefs } from "pinia";
import { log } from "./Logger.js";
import { loadNotificationCenterSubscriptionReq } from "../services/api/requests/notificationCenter.js";
import { loadSocketConnection, addBonusNotificationItem } from "../services/betting.js";
import { loadProjectInfo } from "../services/common.js";
import { useCommon } from "../store/common.js";
import { useEnvironments } from "../store/environments.js";
import { useMultilangStore } from "../store/multilang.js";
import { useUserInfo } from "../store/user/userInfo.js";
let notificationCenterClient = null;
let latestStartId = 0;
let $bus = {};
const CHANNELS_TYPE_PUBLIC = "public";
const CHANNELS_TYPE_PRIVATE = "private";
const CHANNELS_BY_TYPE = {
  [CHANNELS_TYPE_PUBLIC]: [
    "public:wins",
    "public:jackpots_changes"
  ],
  [CHANNELS_TYPE_PRIVATE]: [
    "comps_award",
    "bonuses_changes",
    "freespins_changes",
    "lootboxes_changes",
    "game_limits",
    "tournaments_statuses",
    "groups_updates",
    "jackpot_win_award",
    "allsecure_notification",
    "analytics",
    "personal_notifications",
    "tournament_notifications",
    "payments_events",
    "payments_changes",
    "payment_methods_updated",
    "balance",
    "game_insufficient_funds_prediction"
  ]
};
function init(bus) {
  if (!bus) {
    return;
  }
  $bus = bus;
}
function buildNotificationCenterChannel({ clientName, channel, user, isPrivate }) {
  const suffix = isPrivate ? `#${user}` : "";
  return `ws:${clientName}:${channel}${suffix}`;
}
function subscribeNotificationCenterChannels(client, channelsType, settings) {
  const isPrivate = channelsType === CHANNELS_TYPE_PRIVATE;
  CHANNELS_BY_TYPE[channelsType].forEach((channel) => {
    const channelName = buildNotificationCenterChannel({
      clientName: settings.client_name,
      channel,
      user: settings.user,
      isPrivate
    });
    const sub = client.newSubscription(channelName, {});
    sub.on("publication", (pub) => {
      if (client === notificationCenterClient) {
        $bus.$emit?.(`websocket.${channel}`, pub);
      }
    });
    sub.subscribe();
  });
}
function stopNotificationCenterFlow() {
  if (!notificationCenterClient) {
    return;
  }
  notificationCenterClient.disconnect();
  notificationCenterClient = null;
}
function handleNotificationCenterDisconnect(client) {
  if (notificationCenterClient !== client) {
    return;
  }
  stopNotificationCenterFlow();
}
async function startNotificationCenterFlow(startId) {
  try {
    const user = useUserInfo();
    const userId = user.getUserInfo.id;
    const settings = await loadNotificationCenterSubscriptionReq();
    if (startId !== latestStartId || user.getUserInfo.id !== userId) {
      return false;
    }
    if (!settings?.url || !settings?.token || !settings?.client_name) {
      return false;
    }
    const client = new Centrifuge(
      `${settings.url}/connection/websocket`,
      { token: settings.token }
    );
    subscribeNotificationCenterChannels(client, CHANNELS_TYPE_PUBLIC, settings);
    if (settings.user) {
      subscribeNotificationCenterChannels(client, CHANNELS_TYPE_PRIVATE, settings);
    }
    client.on("error", (err) => {
      handleNotificationCenterDisconnect(client);
      log.error("NOTIFICATION_CENTER_REALTIME_ERROR", err);
    });
    client.on("disconnected", () => handleNotificationCenterDisconnect(client));
    notificationCenterClient = client;
    client.connect();
    return true;
  } catch (err) {
    if (startId === latestStartId) {
      stopNotificationCenterFlow();
    }
    log.error("START_NOTIFICATION_CENTER_REALTIME_ERROR", err);
    return false;
  }
}
async function start() {
  if (typeof location === "undefined") {
    return;
  }
  const { useMocker } = useEnvironments();
  if (useMocker) {
    return;
  }
  const startId = ++latestStartId;
  disconnect();
  const shouldUseNotificationCenter = await shouldUseNotificationCenterFlow();
  if (shouldUseNotificationCenter && startId === latestStartId) {
    await startNotificationCenterFlow(startId);
    return;
  }
}
async function shouldUseNotificationCenterFlow() {
  const { infoProject } = storeToRefs(useCommon());
  await loadProjectInfo();
  return infoProject.value?.notification_center?.new_realtime_notifications_flow_enabled === true;
}
function disconnect() {
  stopNotificationCenterFlow();
}
function stopBetting() {
  {
    return;
  }
}
async function startBetting(url) {
  try {
    stopBetting();
    const { getUserInfo } = storeToRefs(useUserInfo());
    const { getUserLocale } = storeToRefs(useMultilangStore());
    const { token, channels } = await loadSocketConnection(getUserInfo.value.user_id, getUserLocale.value);
    const [channelItem] = channels;
    if (!channelItem) {
      throw new Error("Socket channel is missing");
    }
    const cent = new Centrifuge(url, {
      ...token
    });
    const sub = cent.newSubscription(channelItem.channel, {
      token: channelItem.token
    });
    sub.on("publication", ({ data }) => {
      if (data.event_name === "bonus_issued") {
        addBonusNotificationItem(data.message.type, data.message.id);
      }
    });
    sub.subscribe();
    cent.connect();
  } catch (err) {
    log.error("BETTING_WEBSOCKET_CONNECTION", err);
  }
}
const WebsocketController = {
  init,
  start,
  startBetting
};
export {
  CHANNELS_TYPE_PRIVATE,
  CHANNELS_TYPE_PUBLIC,
  WebsocketController as default
};
//# sourceMappingURL=WebsocketController.js.map
