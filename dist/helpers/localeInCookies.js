import { Buffer } from "buffer";
import { CookieController } from "../controllers/CookieController.js";
const KEY_LOCALE = "locale";
function getLocale() {
  const localeInCookie = CookieController.get(KEY_LOCALE)?.split("==")[0];
  if (localeInCookie) {
    return Buffer.from(localeInCookie, "base64").toString("ascii").replace(/"/g, "");
  }
  return;
}
export {
  getLocale
};
//# sourceMappingURL=localeInCookies.js.map
