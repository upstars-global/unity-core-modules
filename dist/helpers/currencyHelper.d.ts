export declare const COUNT_SATOSHI_BY_CURRENCY: Record<string, number>;
export declare const currencyView: (value: unknown, currency?: string, toCeil?: boolean | null, subUntil?: number, maxFractionDigits?: number, transformCrypto?: boolean) => string;
export declare const sanitizeNumber: (num: unknown, separator?: string) => any;
export declare const parseFloatFromString: (value?: string) => number;
