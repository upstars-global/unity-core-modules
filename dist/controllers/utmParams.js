import { CookieController } from "./CookieController.js";
const UTM_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "sub_id"
];
function getUtmParamsFromCookies() {
  const utmParams = {};
  UTM_PARAMS.forEach((key) => {
    utmParams[key] = CookieController.get(key);
  });
  return utmParams;
}
export {
  UTM_PARAMS,
  getUtmParamsFromCookies
};
//# sourceMappingURL=utmParams.js.map
