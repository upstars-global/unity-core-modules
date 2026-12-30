interface PromoItem {
    end_at?: string;
    sortOrder?: number;
    status?: unknown;
}
export declare function filterByStatus<T extends PromoItem>(arr: T[], status: unknown): T[];
export {};
