import type { IBannerConfig } from "../models/banners";
interface Gradient {
    colorLeft: string;
    colorLeftCenter: string;
    colorRightCenter: string;
    colorRight: string;
}
export declare const getCssGradient: (gradient?: Gradient) => {
    extendedGradient: {
        background: string;
    };
    shortGradient: {
        background: string;
    };
};
export declare const TYPE_ACTION_BUTTON: {
    TOURNAMENTS: string;
    LOTTERY: string;
};
export declare function getActionsByStatus(list: never[] | undefined, frontId: string): undefined;
export declare function isSameHost(url: string): boolean;
export declare function sortBanners(list: IBannerConfig[], sortBy: string): IBannerConfig[];
export {};
