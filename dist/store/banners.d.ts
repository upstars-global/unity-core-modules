import type { BannerWeekday, IBannerConfig, IViewedGTMBanners } from "../models/banners";
import type { IFileCMS } from "../services/api/DTO/CMS";
export declare const useBannerStore: import("pinia").StoreDefinition<"bannerStore", Pick<{
    setTermsFiles: (files: IFileCMS[]) => void;
    setBanners: (list: IBannerConfig[]) => void;
    banners: import("vue").Ref<{
        liveTime?: {
            start?: string | undefined;
            end?: string | undefined;
            days?: BannerWeekday[] | null | undefined;
        } | undefined;
        categories: string[];
        url: string;
        description: {
            text: string;
            size: string;
        };
        id: string;
        logged: boolean;
        title: {
            text: string;
        };
        identity: number;
        gradient: {
            colorLeft: string;
            colorLeftCenter: string;
            colorRightCenter: string;
            colorRight: string;
        };
        labels: [{
            title: string;
        }];
        button: {
            name: string;
            url: string;
        };
        secondButton?: {
            name: string;
            popup: {
                title: string;
                secondTitle: string;
                desc: string;
            };
        } | undefined;
        order: Record<string, number>;
        image: string;
        overlayImage: string;
        frontend_identifier: string;
        isSkeleton: boolean;
        groupIds?: import("..").UserGroup[] | undefined;
    }[], IBannerConfig[] | {
        liveTime?: {
            start?: string | undefined;
            end?: string | undefined;
            days?: BannerWeekday[] | null | undefined;
        } | undefined;
        categories: string[];
        url: string;
        description: {
            text: string;
            size: string;
        };
        id: string;
        logged: boolean;
        title: {
            text: string;
        };
        identity: number;
        gradient: {
            colorLeft: string;
            colorLeftCenter: string;
            colorRightCenter: string;
            colorRight: string;
        };
        labels: [{
            title: string;
        }];
        button: {
            name: string;
            url: string;
        };
        secondButton?: {
            name: string;
            popup: {
                title: string;
                secondTitle: string;
                desc: string;
            };
        } | undefined;
        order: Record<string, number>;
        image: string;
        overlayImage: string;
        frontend_identifier: string;
        isSkeleton: boolean;
        groupIds?: import("..").UserGroup[] | undefined;
    }[]>;
    termsFiles: import("vue").Ref<{
        id: string;
        url: string;
        categories: string[];
        description: string;
    }[], IFileCMS[] | {
        id: string;
        url: string;
        categories: string[];
        description: string;
    }[]>;
    getBannersData: import("vue").ComputedRef<IBannerConfig[]>;
    viewedGTMBanners: import("vue").Ref<{
        promotion_id: string | number;
        promotion_name: string;
        location_id: string;
        creative_slot: number;
    }[], IViewedGTMBanners[] | {
        promotion_id: string | number;
        promotion_name: string;
        location_id: string;
        creative_slot: number;
    }[]>;
    setViewedGTMBanners: (items: IViewedGTMBanners) => void;
    clearViewedGTMBanners: () => void;
}, "banners" | "termsFiles" | "viewedGTMBanners">, Pick<{
    setTermsFiles: (files: IFileCMS[]) => void;
    setBanners: (list: IBannerConfig[]) => void;
    banners: import("vue").Ref<{
        liveTime?: {
            start?: string | undefined;
            end?: string | undefined;
            days?: BannerWeekday[] | null | undefined;
        } | undefined;
        categories: string[];
        url: string;
        description: {
            text: string;
            size: string;
        };
        id: string;
        logged: boolean;
        title: {
            text: string;
        };
        identity: number;
        gradient: {
            colorLeft: string;
            colorLeftCenter: string;
            colorRightCenter: string;
            colorRight: string;
        };
        labels: [{
            title: string;
        }];
        button: {
            name: string;
            url: string;
        };
        secondButton?: {
            name: string;
            popup: {
                title: string;
                secondTitle: string;
                desc: string;
            };
        } | undefined;
        order: Record<string, number>;
        image: string;
        overlayImage: string;
        frontend_identifier: string;
        isSkeleton: boolean;
        groupIds?: import("..").UserGroup[] | undefined;
    }[], IBannerConfig[] | {
        liveTime?: {
            start?: string | undefined;
            end?: string | undefined;
            days?: BannerWeekday[] | null | undefined;
        } | undefined;
        categories: string[];
        url: string;
        description: {
            text: string;
            size: string;
        };
        id: string;
        logged: boolean;
        title: {
            text: string;
        };
        identity: number;
        gradient: {
            colorLeft: string;
            colorLeftCenter: string;
            colorRightCenter: string;
            colorRight: string;
        };
        labels: [{
            title: string;
        }];
        button: {
            name: string;
            url: string;
        };
        secondButton?: {
            name: string;
            popup: {
                title: string;
                secondTitle: string;
                desc: string;
            };
        } | undefined;
        order: Record<string, number>;
        image: string;
        overlayImage: string;
        frontend_identifier: string;
        isSkeleton: boolean;
        groupIds?: import("..").UserGroup[] | undefined;
    }[]>;
    termsFiles: import("vue").Ref<{
        id: string;
        url: string;
        categories: string[];
        description: string;
    }[], IFileCMS[] | {
        id: string;
        url: string;
        categories: string[];
        description: string;
    }[]>;
    getBannersData: import("vue").ComputedRef<IBannerConfig[]>;
    viewedGTMBanners: import("vue").Ref<{
        promotion_id: string | number;
        promotion_name: string;
        location_id: string;
        creative_slot: number;
    }[], IViewedGTMBanners[] | {
        promotion_id: string | number;
        promotion_name: string;
        location_id: string;
        creative_slot: number;
    }[]>;
    setViewedGTMBanners: (items: IViewedGTMBanners) => void;
    clearViewedGTMBanners: () => void;
}, "getBannersData">, Pick<{
    setTermsFiles: (files: IFileCMS[]) => void;
    setBanners: (list: IBannerConfig[]) => void;
    banners: import("vue").Ref<{
        liveTime?: {
            start?: string | undefined;
            end?: string | undefined;
            days?: BannerWeekday[] | null | undefined;
        } | undefined;
        categories: string[];
        url: string;
        description: {
            text: string;
            size: string;
        };
        id: string;
        logged: boolean;
        title: {
            text: string;
        };
        identity: number;
        gradient: {
            colorLeft: string;
            colorLeftCenter: string;
            colorRightCenter: string;
            colorRight: string;
        };
        labels: [{
            title: string;
        }];
        button: {
            name: string;
            url: string;
        };
        secondButton?: {
            name: string;
            popup: {
                title: string;
                secondTitle: string;
                desc: string;
            };
        } | undefined;
        order: Record<string, number>;
        image: string;
        overlayImage: string;
        frontend_identifier: string;
        isSkeleton: boolean;
        groupIds?: import("..").UserGroup[] | undefined;
    }[], IBannerConfig[] | {
        liveTime?: {
            start?: string | undefined;
            end?: string | undefined;
            days?: BannerWeekday[] | null | undefined;
        } | undefined;
        categories: string[];
        url: string;
        description: {
            text: string;
            size: string;
        };
        id: string;
        logged: boolean;
        title: {
            text: string;
        };
        identity: number;
        gradient: {
            colorLeft: string;
            colorLeftCenter: string;
            colorRightCenter: string;
            colorRight: string;
        };
        labels: [{
            title: string;
        }];
        button: {
            name: string;
            url: string;
        };
        secondButton?: {
            name: string;
            popup: {
                title: string;
                secondTitle: string;
                desc: string;
            };
        } | undefined;
        order: Record<string, number>;
        image: string;
        overlayImage: string;
        frontend_identifier: string;
        isSkeleton: boolean;
        groupIds?: import("..").UserGroup[] | undefined;
    }[]>;
    termsFiles: import("vue").Ref<{
        id: string;
        url: string;
        categories: string[];
        description: string;
    }[], IFileCMS[] | {
        id: string;
        url: string;
        categories: string[];
        description: string;
    }[]>;
    getBannersData: import("vue").ComputedRef<IBannerConfig[]>;
    viewedGTMBanners: import("vue").Ref<{
        promotion_id: string | number;
        promotion_name: string;
        location_id: string;
        creative_slot: number;
    }[], IViewedGTMBanners[] | {
        promotion_id: string | number;
        promotion_name: string;
        location_id: string;
        creative_slot: number;
    }[]>;
    setViewedGTMBanners: (items: IViewedGTMBanners) => void;
    clearViewedGTMBanners: () => void;
}, "setTermsFiles" | "setBanners" | "setViewedGTMBanners" | "clearViewedGTMBanners">>;
