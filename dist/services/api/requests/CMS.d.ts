import type { IFileCMS, IPageItemCMS, IPageItemConfig, ISnippetItemCMS } from "../DTO/CMS";
export declare function loadCMSPagesReq(locale: string): Promise<IPageItemConfig[] | undefined>;
export declare function loadCMSSnippetsReq(locale: string): Promise<ISnippetItemCMS[] | undefined>;
export declare function loadAllFilesFromCMSReq(locale: string): Promise<IFileCMS[]>;
export declare function loadPageContentFromCmsReq(slugPage: string, locale?: string): Promise<IPageItemCMS | void>;
