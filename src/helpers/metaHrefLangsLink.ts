import { getUnityConfig } from "../core/registry";

interface IAllDomainsHrefLangs {
    rel: string;
    hreflang: string;
    href: string;
}

export function metaHrefLangsLink(routePath: string): IAllDomainsHrefLangs[] {
    const allDomainsHrefLangs: IAllDomainsHrefLangs[] = [];
    const { availableLocales, mainLocalesAndDomains = {} } = getUnityConfig("locales");

    Object.keys(mainLocalesAndDomains).forEach((locale) => {
        if (availableLocales[locale] === true) {
            allDomainsHrefLangs.push({
                rel: "alternate",
                hreflang: locale,
                href: `https://${ mainLocalesAndDomains[locale] }${ routePath }`,
            });
        }
    });

    return allDomainsHrefLangs;
}
