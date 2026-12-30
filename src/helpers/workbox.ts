import { getUnityConfig } from "../core/registry";
import { getDefaultLocaleByHostname } from "./getDefaultLocaleByHostname";

function getPathLocale(pathname: string): string | null {
    const [ , lang ] = pathname.split("/");

    return Object.values(getUnityConfig("locales").locales).includes(lang) ? lang : null;
}

interface IResConfig {
    status: 200 | 301 | 302;
    url: string;
}
export function localeHostname(url: URL, savedLoc: string): IResConfig {
    const pathLoc = getPathLocale(url.pathname);
    const hostLoc = getDefaultLocaleByHostname();
    const reqLoc = pathLoc || hostLoc;

    if (savedLoc === hostLoc && hostLoc === pathLoc) {
        return {
            status: 301,
            url: url.pathname.replace(`/${pathLoc}`, ""),
        };
    }

    if (savedLoc === reqLoc) {
        return {
            status: 200,
            url: "",
        };
    }

    if (savedLoc === hostLoc) {
        return {
            status: 302,
            url: url.pathname.replace(`/${pathLoc}`, ""),
        };
    }

    if (pathLoc) {
        return {
            status: 302,
            url: url.pathname.replace(pathLoc, savedLoc),
        };
    }

    if (url.pathname === "/") {
        return {
            status: 302,
            url: `/${savedLoc}`,
        };
    }

    return {
        status: 302,
        url: `/${savedLoc}${url.pathname}`,
    };
}

export function getResponseConfig(url: URL, savedLoc: string): IResConfig {
    const config = localeHostname(url, savedLoc);

    return {
        status: config.status,
        url: `${ url.origin }${ config.url }${ url.search }`,
    };
}
