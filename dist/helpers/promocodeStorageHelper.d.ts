declare const depositPromocodeStorage: {
    set(value: unknown): void;
    get(): string | null;
    remove(): void;
};
declare const depositPromocodeShowedStorage: {
    set(value: unknown): void;
    get(): string | null;
    remove(): void;
};
declare const depositMinValueStorage: {
    set(value: unknown): void;
    get(): string | null;
    remove(): void;
};
declare const giftPromocodeStorage: {
    set(value: unknown): void;
    get(): string | null;
    remove(): void;
};
declare function clearAllDepositePromocodeStorage(): void;
export { clearAllDepositePromocodeStorage, depositMinValueStorage, depositPromocodeShowedStorage, depositPromocodeStorage, giftPromocodeStorage, };
