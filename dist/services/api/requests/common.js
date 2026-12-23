import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function sendContactMessageReq(contact) {
  try {
    return await http().post("/api/send_contact_message", contact);
  } catch ({ response }) {
    log.error("SEND_CONTACT_MESSAGE", response);
    throw response.data.errors;
  }
}
async function fetchCurrentIPReq() {
  try {
    const { data } = await http().get("/api/current_ip");
    return data;
  } catch ({ response }) {
    log.error("LOAD_CURRENT_IP_ERROR", response);
  }
}
async function sendPWAEventReq(event) {
  try {
    const { data } = await http().post("/api/pwa_events", { event });
    return data;
  } catch ({ response }) {
    log.error("SEND_PWA_EVENT_ERROR", response);
  }
}
export {
  fetchCurrentIPReq,
  sendContactMessageReq,
  sendPWAEventReq
};
//# sourceMappingURL=common.js.map
