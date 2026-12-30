import { type ICurrentPage, ICurrentPageMeta, type IPageCMSPrepare } from "../models/CMS";
import type { ISnippetItemCMS } from "../services/api/DTO/CMS";
export declare const useCMS: import("pinia").StoreDefinition<"CMS", Pick<{
    staticPages: import("vue").Ref<{
        slug: string;
        url: string;
        hidden: boolean;
        pageType: "static";
        categories: string[];
        path: string;
        layout: "default";
        id: string;
        title: string;
        children: {
            categories: string[];
            path: string;
            layout: "default";
            id: string;
            title: string;
            children: /*elided*/ any[];
        }[];
    }[], IPageCMSPrepare[] | {
        slug: string;
        url: string;
        hidden: boolean;
        pageType: "static";
        categories: string[];
        path: string;
        layout: "default";
        id: string;
        title: string;
        children: {
            categories: string[];
            path: string;
            layout: "default";
            id: string;
            title: string;
            children: /*elided*/ any[];
        }[];
    }[]>;
    snippets: import("vue").Ref<{
        categories: string[];
        id: string;
        content: string;
    }[], ISnippetItemCMS[] | {
        categories: string[];
        id: string;
        content: string;
    }[]>;
    inflight: Map<string, Promise<void | import("..").IPageItemCMS>>;
    setStaticPages: (pages: IPageCMSPrepare[]) => void;
    setSnippets: (snippetsData: ISnippetItemCMS[]) => void;
    setCurrentStaticPage: (page: ICurrentPage | null) => void;
    currentStaticPage: import("vue").Ref<ICurrentPage | null | undefined, ICurrentPage | null | undefined>;
    contentCurrentPage: import("vue").Ref<Record<string, ICurrentPage>, Record<string, ICurrentPage>>;
    setPageContent: ({ page, url }: {
        page: ICurrentPage;
        url: string;
    }) => void;
    setSeoMeta: ({ meta, url }: {
        meta: ICurrentPageMeta;
        url: string;
    }) => void;
    seoMeta: import("vue").Ref<Record<string, ICurrentPageMeta>, Record<string, ICurrentPageMeta>>;
    getStaticPageBySlug: (slug: string) => {
        slug: string;
        url: string;
        hidden: boolean;
        pageType: "static";
        categories: string[];
        path: string;
        layout: "default";
        id: string;
        title: string;
        children: {
            categories: string[];
            path: string;
            layout: "default";
            id: string;
            title: string;
            children: /*elided*/ any[];
        }[];
    } | undefined;
    getUnhiddenStaticPages: import("vue").ComputedRef<IPageCMSPrepare[]>;
    getSeoMainPageFooter: import("vue").ComputedRef<unknown>;
    ensureStaticIfReady: (slug: string) => string | void;
    seoCurrentDescription: import("vue").Ref<string, string>;
    setCurrentPageSeoDescription: (description: string) => void;
    noIndex: import("vue").Ref<boolean, boolean>;
    setNoIndex: (noIndexData: boolean) => void;
}, "staticPages" | "snippets" | "inflight" | "currentStaticPage" | "contentCurrentPage" | "seoMeta" | "seoCurrentDescription" | "noIndex">, Pick<{
    staticPages: import("vue").Ref<{
        slug: string;
        url: string;
        hidden: boolean;
        pageType: "static";
        categories: string[];
        path: string;
        layout: "default";
        id: string;
        title: string;
        children: {
            categories: string[];
            path: string;
            layout: "default";
            id: string;
            title: string;
            children: /*elided*/ any[];
        }[];
    }[], IPageCMSPrepare[] | {
        slug: string;
        url: string;
        hidden: boolean;
        pageType: "static";
        categories: string[];
        path: string;
        layout: "default";
        id: string;
        title: string;
        children: {
            categories: string[];
            path: string;
            layout: "default";
            id: string;
            title: string;
            children: /*elided*/ any[];
        }[];
    }[]>;
    snippets: import("vue").Ref<{
        categories: string[];
        id: string;
        content: string;
    }[], ISnippetItemCMS[] | {
        categories: string[];
        id: string;
        content: string;
    }[]>;
    inflight: Map<string, Promise<void | import("..").IPageItemCMS>>;
    setStaticPages: (pages: IPageCMSPrepare[]) => void;
    setSnippets: (snippetsData: ISnippetItemCMS[]) => void;
    setCurrentStaticPage: (page: ICurrentPage | null) => void;
    currentStaticPage: import("vue").Ref<ICurrentPage | null | undefined, ICurrentPage | null | undefined>;
    contentCurrentPage: import("vue").Ref<Record<string, ICurrentPage>, Record<string, ICurrentPage>>;
    setPageContent: ({ page, url }: {
        page: ICurrentPage;
        url: string;
    }) => void;
    setSeoMeta: ({ meta, url }: {
        meta: ICurrentPageMeta;
        url: string;
    }) => void;
    seoMeta: import("vue").Ref<Record<string, ICurrentPageMeta>, Record<string, ICurrentPageMeta>>;
    getStaticPageBySlug: (slug: string) => {
        slug: string;
        url: string;
        hidden: boolean;
        pageType: "static";
        categories: string[];
        path: string;
        layout: "default";
        id: string;
        title: string;
        children: {
            categories: string[];
            path: string;
            layout: "default";
            id: string;
            title: string;
            children: /*elided*/ any[];
        }[];
    } | undefined;
    getUnhiddenStaticPages: import("vue").ComputedRef<IPageCMSPrepare[]>;
    getSeoMainPageFooter: import("vue").ComputedRef<unknown>;
    ensureStaticIfReady: (slug: string) => string | void;
    seoCurrentDescription: import("vue").Ref<string, string>;
    setCurrentPageSeoDescription: (description: string) => void;
    noIndex: import("vue").Ref<boolean, boolean>;
    setNoIndex: (noIndexData: boolean) => void;
}, "getUnhiddenStaticPages" | "getSeoMainPageFooter">, Pick<{
    staticPages: import("vue").Ref<{
        slug: string;
        url: string;
        hidden: boolean;
        pageType: "static";
        categories: string[];
        path: string;
        layout: "default";
        id: string;
        title: string;
        children: {
            categories: string[];
            path: string;
            layout: "default";
            id: string;
            title: string;
            children: /*elided*/ any[];
        }[];
    }[], IPageCMSPrepare[] | {
        slug: string;
        url: string;
        hidden: boolean;
        pageType: "static";
        categories: string[];
        path: string;
        layout: "default";
        id: string;
        title: string;
        children: {
            categories: string[];
            path: string;
            layout: "default";
            id: string;
            title: string;
            children: /*elided*/ any[];
        }[];
    }[]>;
    snippets: import("vue").Ref<{
        categories: string[];
        id: string;
        content: string;
    }[], ISnippetItemCMS[] | {
        categories: string[];
        id: string;
        content: string;
    }[]>;
    inflight: Map<string, Promise<void | import("..").IPageItemCMS>>;
    setStaticPages: (pages: IPageCMSPrepare[]) => void;
    setSnippets: (snippetsData: ISnippetItemCMS[]) => void;
    setCurrentStaticPage: (page: ICurrentPage | null) => void;
    currentStaticPage: import("vue").Ref<ICurrentPage | null | undefined, ICurrentPage | null | undefined>;
    contentCurrentPage: import("vue").Ref<Record<string, ICurrentPage>, Record<string, ICurrentPage>>;
    setPageContent: ({ page, url }: {
        page: ICurrentPage;
        url: string;
    }) => void;
    setSeoMeta: ({ meta, url }: {
        meta: ICurrentPageMeta;
        url: string;
    }) => void;
    seoMeta: import("vue").Ref<Record<string, ICurrentPageMeta>, Record<string, ICurrentPageMeta>>;
    getStaticPageBySlug: (slug: string) => {
        slug: string;
        url: string;
        hidden: boolean;
        pageType: "static";
        categories: string[];
        path: string;
        layout: "default";
        id: string;
        title: string;
        children: {
            categories: string[];
            path: string;
            layout: "default";
            id: string;
            title: string;
            children: /*elided*/ any[];
        }[];
    } | undefined;
    getUnhiddenStaticPages: import("vue").ComputedRef<IPageCMSPrepare[]>;
    getSeoMainPageFooter: import("vue").ComputedRef<unknown>;
    ensureStaticIfReady: (slug: string) => string | void;
    seoCurrentDescription: import("vue").Ref<string, string>;
    setCurrentPageSeoDescription: (description: string) => void;
    noIndex: import("vue").Ref<boolean, boolean>;
    setNoIndex: (noIndexData: boolean) => void;
}, "setStaticPages" | "setSnippets" | "setCurrentStaticPage" | "setPageContent" | "setSeoMeta" | "getStaticPageBySlug" | "ensureStaticIfReady" | "setCurrentPageSeoDescription" | "setNoIndex">>;
