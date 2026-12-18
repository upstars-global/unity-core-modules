export declare function loadLootboxesList({ reload }?: {
    reload?: boolean;
}): Promise<void>;
export declare function loadPrizeOfLootbox(id: number): Promise<unknown>;
export declare function loadMockWheel(): Promise<void>;
export declare function loadMockSegmentsWheel(): Promise<void>;
export declare function loadPageContentFormCMS(): Promise<void>;
export declare function loadPageContentFormCMSBySlug(slug: string): Promise<void>;
export declare function loadRedeemableSpinInfo(): Promise<void>;
