import { ICurrentPage } from "../models/CMS";
import { IFileCMS } from "./api/DTO/CMS";
import { loadPageContentFromCmsReq } from "./api/requests/CMS";
export declare function loadStaticPages({ reload }?: {
    reload: boolean;
}): Promise<import(".").IPageItemConfig[] | undefined>;
export declare function loadCMSSnippets({ reload }?: {
    reload?: boolean | undefined;
}): Promise<import(".").ISnippetItemCMS[] | undefined>;
export declare function fetchCmsPageOnce(slug: string, locale?: string): ReturnType<typeof loadPageContentFromCmsReq>;
type StaticPageRoute = {
    path: string;
    name?: string;
    meta?: {
        metaUrl?: string;
    };
};
type StaticPageExplicitSource = {
    slug: string;
    seoUrl?: string;
};
type StaticPageSource = string | StaticPageRoute | StaticPageExplicitSource;
export declare function loadCurrentStaticPage(source: StaticPageSource, seoUrl?: string): Promise<string | ICurrentPage>;
export declare function loadCMSPages(): Promise<IFileCMS[] | undefined>;
export {};
