import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadWebsocketTokenReq() {
  try {
    const { data } = await http().post(
      "/api/v2/websocket/token",
      null,
      {
        headers: {
          "X-Api-Target": "sport"
        }
      }
    );
    return data;
  } catch (err) {
    log.error("LOAD_BET_WEBSOCKET_TOKEN", err);
    throw err;
  }
}
async function loadWebsocketAuthorizeReq(client, locale) {
  try {
    const { data } = await http().post(
      "/api/v2/websocket/authorize",
      {
        client: client.toString(),
        channels: [
          `$private:${locale}.platform_user.${client}`
        ]
      },
      {
        headers: {
          "X-Api-Target": "sport"
        }
      }
    );
    return data.channels;
  } catch (err) {
    log.error("LOAD_BET_WEBSOCKET_AUTHORIZE", err);
    throw err;
  }
}
export {
  loadWebsocketAuthorizeReq,
  loadWebsocketTokenReq
};
//# sourceMappingURL=websocket.js.map
