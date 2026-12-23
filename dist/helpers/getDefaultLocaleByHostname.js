import { getUnityConfig } from "../core/registry.js";
function getDefaultLocaleByHostname() {
  const { countryByHost, defaultLocaleByCountry } = getUnityConfig("locales");
  const country = countryByHost[window?.location?.hostname];
  return defaultLocaleByCountry[country] || defaultLocaleByCountry.default;
}
export {
  getDefaultLocaleByHostname
};
//# sourceMappingURL=getDefaultLocaleByHostname.js.map
