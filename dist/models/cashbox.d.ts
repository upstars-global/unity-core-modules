export type CurrencyCode = "EUR" | "USD" | "GBP" | "CAD" | "AUD" | "NZD" | "BRL" | "NOK" | "JPY" | "BTC" | "LTC" | "ETH" | "BCH" | "DOG" | "USDT";
export type Step = {
    min: number;
    max: number | "Infinity";
    step: number;
};
export type CurrencyConfig = {
    defaultAmount: number;
    rounding: number;
    steps: Step[];
};
export type PaymentType = "deposit" | "cashout";
export type CurrencyData = {
    default: Partial<Record<CurrencyCode, CurrencyConfig>>;
    [key: string]: Partial<Record<CurrencyCode, Partial<CurrencyConfig>>>;
};
export interface IPaymentHistoryPayload {
    page_size?: number;
    page?: number;
    filter?: {
        currency?: CurrencyCode;
        type?: PaymentType;
        from?: string;
        to?: string;
    };
}
