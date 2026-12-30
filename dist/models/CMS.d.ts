import type { IPageItemCMS, IPageItemConfig } from "../services/api/DTO/CMS";
import { IRedeemableCards } from "../services/api/DTO/compPoints";
import { Currencies } from "./enums/currencies";
export interface IPageCMSPrepare extends IPageItemConfig {
    slug: string;
    url: string;
    hidden: boolean;
    pageType: "static";
}
declare enum EnumCategories {
    bottomMenu = "bottom-menu",
    bottomMenuHelp = "bottom-menu-help",
    customPage = "custom-page",
    page = "page",
    seoPage = "seo-page",
    termsPage = "terms-page",
    topMenu = "top-menu"
}
type JsonFields = {
    maxWin?: Record<Currencies, number>;
    cards?: Record<string, IRedeemableCards[]>;
    [key: string]: unknown;
};
export interface ICurrentPageMeta {
    metaDescription?: string;
    metaKeywords?: string;
    metaTitle?: string;
    json?: string;
    mainContent?: string;
    blocks?: string;
    content?: string;
}
export interface ICurrentPage {
    content: string;
    id: string;
    slug: string;
    title: string;
    meta: ICurrentPageMeta;
    json: JsonFields;
}
export interface IStaticPage {
    id: string;
    title: string;
    slug: string;
    url: string;
    hidden: false;
    pageType: string;
    categories: EnumCategories[];
    path: string;
    layout: "default";
}
export declare class CurrentPage implements ICurrentPage {
    content: string;
    id: string;
    slug: string;
    title: string;
    contentMain: string;
    json: JsonFields;
    meta: ICurrentPageMeta;
    constructor(data: IPageItemCMS);
}
export {};
