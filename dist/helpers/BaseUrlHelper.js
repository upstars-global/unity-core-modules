import { getUnityConfig } from "../core/registry.js";
function isLocaleInUrl(locale) {
  return Object.values(getUnityConfig("locales").locales).includes(locale);
}
function getBaseUrl(url) {
  const localeFromURL = String(url).split("/")[1];
  return isLocaleInUrl(localeFromURL) && `/${localeFromURL}/` || "/";
}
function replaceBaseUrl(path) {
  const localeFromURL = String(path).split("/")[1];
  const regexp = new RegExp("/" + localeFromURL + "/?");
  return isLocaleInUrl(localeFromURL) ? path.replace(regexp, "/") : path;
}
export {
  getBaseUrl,
  replaceBaseUrl
};
//# sourceMappingURL=BaseUrlHelper.js.map
