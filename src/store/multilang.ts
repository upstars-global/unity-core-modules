import { defineStore } from "pinia";
import { computed, ref } from "vue";

import { getUnityConfig } from "../core/registry";
import { getLocale } from "../helpers/localeInCookies";
import type { LocaleName, Locales } from "../services/api/DTO/multilang";

export interface IDefaultLocaleByCountry {
    [key: string]: string;
    default: string;
}

export interface IMultilangDefaultParams {
    defaultCountry: string;
    defaultLocaleByCountry: IDefaultLocaleByCountry;
}

export const useMultilangStore = defineStore("multilang", () => {
    const locales = ref<Locales>([]);
    const locale = ref<LocaleName>("");
    const geo = ref("");
    const country = ref("");
    const localesConfig = getUnityConfig("locales");
    const defaultCountry = ref(localesConfig.defaultCountry);
    const defaultLocaleByCountry = ref<IDefaultLocaleByCountry>(localesConfig.defaultLocaleByCountry);

    const getDefaultLang = computed(() => {
        const {
            [country.value]: mainLocale,
            default: defaultLocale,
        } = defaultLocaleByCountry.value;

        return mainLocale || defaultLocale;
    });

    const getUserLocale = computed(() => {
        const cookieLocale = getLocale();
        const activeCookieLocale = cookieLocale && localesConfig.availableLocales[cookieLocale] ? cookieLocale : "";

        return activeCookieLocale || locale.value || getDefaultLang.value;
    });

    const getUserGeo = computed(() => {
        return geo.value || defaultCountry.value;
    });

    function setDefaultParams(data: IMultilangDefaultParams) {
        defaultCountry.value = data.defaultCountry;
        defaultLocaleByCountry.value = data.defaultLocaleByCountry;
    }

    function setLocale(localeName: LocaleName) {
        locale.value = localeName;
    }

    function setLocales(data: Locales) {
        locales.value = data;
    }

    return {
        locales,
        geo,
        locale,
        country,
        getDefaultLang,
        getUserLocale,
        getUserGeo,
        setDefaultParams,
        setLocale,
        setLocales,
    };
});
