import { getUnityConfig } from "../core/registry.js";
function metaHrefLangsLink(routePath) {
  const allDomainsHrefLangs = [];
  const { availableLocales, mainLocalesAndDomains = {} } = getUnityConfig("locales");
  Object.keys(mainLocalesAndDomains).forEach((locale) => {
    if (availableLocales[locale] === true) {
      allDomainsHrefLangs.push({
        rel: "alternate",
        hreflang: locale,
        href: `https://${mainLocalesAndDomains[locale]}${routePath}`
      });
    }
  });
  return allDomainsHrefLangs;
}
export {
  metaHrefLangsLink
};
//# sourceMappingURL=metaHrefLangsLink.js.map
