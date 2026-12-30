import type { IBannerConfig } from "../models/banners";
import type { IJackpotItem } from "../services/api/DTO/jackpot";
export declare function jackpotPrizePool(jackpotData: IJackpotItem, subUntilFn: (currency: string) => number): string;
export declare function prepareJackpotsBanners(bannerConfig: IBannerConfig): IBannerConfig;
