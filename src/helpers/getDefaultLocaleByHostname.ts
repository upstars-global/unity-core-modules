import { getUnityConfig } from "../core/registry";

export function getDefaultLocaleByHostname(): string {
    const { countryByHost, defaultLocaleByCountry } = getUnityConfig("locales");
    const country = countryByHost[window?.location?.hostname];

    return defaultLocaleByCountry[country] || defaultLocaleByCountry.default;
}
