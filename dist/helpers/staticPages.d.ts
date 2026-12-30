import type { IPageCMSPrepare } from "../models/CMS";
import type { IPageItemConfig } from "../services/api/DTO/CMS";
export declare function prepareMapStaticPages(pages: IPageItemConfig[]): IPageCMSPrepare[];
export declare function filterStaticPages(allPages: any[]): any;
export declare function resolveUrlFromRoute(route: {
    path: string;
    name?: string;
    meta?: {
        metaUrl?: string;
    };
}): string;
export declare function normalizeUrl(url: string): string;
