import type { IVipProgress } from "../services/api/DTO/vipAdventuresDTO";
export declare function useVipAdventuresService(): {
    loadVipProgress: () => Promise<IVipProgress | void>;
    loadVipAdventuresConfig: () => Promise<void>;
};
