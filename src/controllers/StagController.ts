import { storeToRefs } from "pinia";

import { STAG_PARTNER_COOKIE } from "../consts/stag";
import { getUnityConfig } from "../core/registry";
import { getAIReferrer, getDocumentReferrer, getReferrerHostname } from "../helpers/referrerHelper";
import { isServer } from "../helpers/ssrHelpers";
import type { IStagByReferName } from "../models/configs";
import { loadStagByReferName } from "../services/common";
import { useMultilangStore } from "../store/multilang";
import { CookieController } from "./CookieController";
import { log } from "./Logger";

const STAG_PARTNER_HOLD_COOKIE = `${STAG_PARTNER_COOKIE}-hold`;

interface IGetStagParams {
    referrer?: string;
    stagsByReferName: IStagByReferName;
    path: string;
    country: string;
}

interface IStagInfo {
    stagId: string;
    stagVisit: string;
}

const expires = 30 * 86400; // 30 days
const stagHoldExpires = 8 * 3600; // 8 hours

function getReferSearchEnginesMatch(referrer: string): string {
    const { referrers } = getUnityConfig("stag");

    if (referrer === referrers.AI) {
        return referrer;
    }

    const hostname = getReferrerHostname(referrer);
    const searchServices = Object.values(referrers).filter((refItem) => refItem !== referrers.AI);

    return searchServices.find((refItem) => hostname.includes(refItem)) || "";
}

function getStagByReferrerName({ referrer, stagsByReferName, path, country } = {} as IGetStagParams): string {
    if (referrer) {
        const searchEngine = getReferSearchEnginesMatch(referrer as string);

        if (!searchEngine) {
            return "";
        }

        const { defaultStagsCountryRefer } = getUnityConfig("stag");
        const localStagsByReferName = defaultStagsCountryRefer ? stagsByReferName || {
            pages: null,
            countries: defaultStagsCountryRefer,
        } : stagsByReferName;

        const stagReferPathValue = localStagsByReferName?.pages?.[searchEngine]?.[path];
        const stagReferGeoValue = localStagsByReferName?.countries?.[country]?.[searchEngine];
        const stagReferOthersGeoValue = localStagsByReferName?.countries?.others?.[searchEngine];

        return stagReferPathValue || stagReferGeoValue || stagReferOthersGeoValue || "";
    }

    return "";
}

function setStag(stag: string): void {
    try {
        CookieController.set(STAG_PARTNER_COOKIE, stag, { expires, path: "/" });
        CookieController.set(STAG_PARTNER_HOLD_COOKIE, stag, { expires: stagHoldExpires, path: "/" });
    } catch (error) {
        log.error("STAG_ERROR_SET_COOKIE", error);
    }
}

function getStag(): string | undefined {
    return CookieController.get(STAG_PARTNER_COOKIE);
}

function getStagHold(): string | undefined {
    return CookieController.get(STAG_PARTNER_HOLD_COOKIE);
}

function getStagInfo(): IStagInfo | null {
    const stag = getStag();

    if (stag) {
        const [ stagId, stagVisit ] = stag.split("_");
        return { stagId, stagVisit };
    }

    return null;
}

function sendLogUserEmptyStag(referrer: string): void {
    log.error("STAG_ERROR_EMPTY", `Referrer: ${referrer}`);
}

async function initStag(queryParams: URLSearchParams, path: string, referrer: string): Promise<void> {
    if (getStag()) {
        return;
    }

    const stagQuery = queryParams.get("stag");

    if (stagQuery) {
        setStag(stagQuery);
    } else {
        const { getUserGeo } = storeToRefs(useMultilangStore());
        const stagByReferName = await loadStagByReferName();

        const stagReferrer = getStagByReferrerName({
            referrer,
            path,
            stagsByReferName: stagByReferName!,
            country: getUserGeo.value,
        });

        if (stagReferrer) {
            setStag(stagReferrer);
        }
    }

    if (referrer && !getStag()) {
        sendLogUserEmptyStag(referrer);
    }
}


function setAffbId(affb_id: string): void {
    try {
        CookieController.set(getUnityConfig("stag").affbIdCookie, affb_id, { expires, path: "/" });
    } catch (error) {
        log.error("AFFB_ID_ERROR_SET_COOKIE", error);
    }
}

function getAffbId(): string | undefined {
    return CookieController.get(getUnityConfig("stag").affbIdCookie);
}

function initAffbId(queryParams: URLSearchParams, referrer: string): void {
    if (getAffbId()) {
        return;
    }

    const affbIdQuery = queryParams.get("affb_id");

    if (affbIdQuery) {
        setAffbId(affbIdQuery);
    } else {
        const searchEngine = getReferSearchEnginesMatch(referrer as string);
        const { affbIdDefault, affbIdNewPartners } = getUnityConfig("stag");
        const useNewPartnersId = affbIdNewPartners && searchEngine;
        const computedAffbId = useNewPartnersId ? affbIdNewPartners : affbIdDefault;

        setAffbId(computedAffbId);
    }
}


function init(): void {
    if (isServer) {
        return;
    }

    const url = new URL(window.location.href);
    const path = url.pathname;
    const queryParams = new URLSearchParams(url.search);
    const { referrers, affbIdCookie } = getUnityConfig("stag");
    const referrer = getAIReferrer(queryParams) ? referrers.AI : getDocumentReferrer() || "";

    if (affbIdCookie) {
        initAffbId(queryParams, referrer);
    }

    initStag(queryParams, path, referrer);
}

export const StagController = {
    init,
    setStag,
    getAffbId,
    getStag,
    getStagHold,
    getStagInfo,
    getStagByReferrerName,
};
