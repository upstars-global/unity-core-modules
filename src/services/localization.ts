import type { Composer, VueI18n } from "vue-i18n";

import { STAG_PARTNER_KEY } from "../consts/stag";
import { StagController } from "../controllers/StagController";
import { getUnityConfig } from "../core/registry";
import { getDefaultLocaleByHostname } from "../helpers/getDefaultLocaleByHostname";
import { redirectToLang } from "../helpers/redirectToLang";
import { getUrlSearchParams } from "../helpers/urlHelpers";
import { useMultilangStore } from "../store/multilang";
import type { LocaleName, Locales } from "./api/DTO/multilang";
import { loadLocalesReq, updateLocalesReq } from "./api/requests/multilang";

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

export async function loadLocales() {
    const { getUserLocale, getDefaultLang, setLocales, setLocale } = useMultilangStore();

    if (getUserLocale) {
        setLocale(getUserLocale);
    }

    const query = getRequestQueryParams();

    return loadLocalesReq(query.toString()).then((data: Locales) => {
        const localesComputed = data.filter((item) => getUnityConfig("locales").availableLocales[item.code] === true);

        setLocales(localesComputed);
        if (!getUserLocale) {
            setLocale(getDefaultLang);
        }
    });
}

export async function updateLocale({ lang }: { lang: LocaleName }) {
    const { locales } = useMultilangStore();

    return updateLocalesReq({ locale: lang }).then(() => {
        redirectToLang(lang, getDefaultLocaleByHostname(), locales);
    });
}

export function changeLocale(i18nInstance: VueI18n | Composer, locale: LocaleName) {
    const multilangStore = useMultilangStore();
    i18nInstance.locale = locale;
    multilangStore.setLocale(locale);
}
