import { STAG_PARTNER_KEY } from "../consts/stag.js";
import { StagController } from "../controllers/StagController.js";
import { getUnityConfig } from "../core/registry.js";
import { getDefaultLocaleByHostname } from "../helpers/getDefaultLocaleByHostname.js";
import { redirectToLang } from "../helpers/redirectToLang.js";
import { getUrlSearchParams } from "../helpers/urlHelpers.js";
import { useMultilangStore } from "../store/multilang.js";
import { loadLocalesReq, updateLocalesReq } from "./api/requests/multilang.js";
function getRequestQueryParams() {
  const requestQueryParams = new URLSearchParams();
  const urlSearchParams = getUrlSearchParams();
  const ref_code = urlSearchParams?.get("ref_code");
  const affb_id = StagController.getAffbId();
  if (ref_code) {
    requestQueryParams.set("ref_code", ref_code);
    const stag = StagController.getStag();
    const stagHold = StagController.getStagHold();
    const referralStag = getUnityConfig("referralStag");
    if ((!stag || !stagHold) && referralStag) {
      StagController.setStag(referralStag);
    }
  }
  if (affb_id) {
    requestQueryParams.set(getUnityConfig("stag").affbIdKey, affb_id);
  }
  const actualStag = StagController.getStag();
  if (actualStag) {
    requestQueryParams.set(STAG_PARTNER_KEY, actualStag);
  }
  return requestQueryParams;
}
async function loadLocales() {
  const { getUserLocale, getDefaultLang, setLocales, setLocale } = useMultilangStore();
  if (getUserLocale) {
    setLocale(getUserLocale);
  }
  const query = getRequestQueryParams();
  return loadLocalesReq(query.toString()).then((data) => {
    const localesComputed = data.filter((item) => getUnityConfig("locales").availableLocales[item.code] === true);
    setLocales(localesComputed);
    if (!getUserLocale) {
      setLocale(getDefaultLang);
    }
  });
}
async function updateLocale({ lang }) {
  const { locales } = useMultilangStore();
  return updateLocalesReq({ locale: lang }).then(() => {
    redirectToLang(lang, getDefaultLocaleByHostname(), locales);
  });
}
function changeLocale(i18nInstance, locale) {
  const multilangStore = useMultilangStore();
  i18nInstance.locale = locale;
  multilangStore.setLocale(locale);
}
export {
  changeLocale,
  loadLocales,
  updateLocale
};
//# sourceMappingURL=localization.js.map
