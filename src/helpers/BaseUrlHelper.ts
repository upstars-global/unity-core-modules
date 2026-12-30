import { getUnityConfig } from "../core/registry";

function isLocaleInUrl(locale: string): boolean {
    return Object.values(getUnityConfig("locales").locales).includes(locale);
}

export function getBaseUrl(url: string): string {
    const localeFromURL = String(url).split("/")[1];
    return isLocaleInUrl(localeFromURL) && `/${ localeFromURL }/` || "/";
}

export function replaceBaseUrl(path: string): string {
    const localeFromURL = String(path).split("/")[1];
    const regexp = new RegExp("/" + localeFromURL + "/?");
    return isLocaleInUrl(localeFromURL) ? path.replace(regexp, "/") : path;
}