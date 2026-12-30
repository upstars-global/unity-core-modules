import type { IStagByReferName } from "../models/configs";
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
declare function getStagByReferrerName({ referrer, stagsByReferName, path, country }?: IGetStagParams): string;
declare function setStag(stag: string): void;
declare function getStag(): string | undefined;
declare function getStagHold(): string | undefined;
declare function getStagInfo(): IStagInfo | null;
declare function getAffbId(): string | undefined;
declare function init(): void;
export declare const StagController: {
    init: typeof init;
    setStag: typeof setStag;
    getAffbId: typeof getAffbId;
    getStag: typeof getStag;
    getStagHold: typeof getStagHold;
    getStagInfo: typeof getStagInfo;
    getStagByReferrerName: typeof getStagByReferrerName;
};
export {};
