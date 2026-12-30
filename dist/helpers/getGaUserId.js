import { CookieController } from "../controllers/CookieController.js";
function getGaUserId() {
  return CookieController.get("_ga")?.replace("GA1.1.", "");
}
export {
  getGaUserId
};
//# sourceMappingURL=getGaUserId.js.map
