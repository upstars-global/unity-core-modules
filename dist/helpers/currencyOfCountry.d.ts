import { currencyCodesOfCountry, ICurrencyCode } from "../models/enums/currencies";
export declare const currencyOfCountry: (country: string) => "EUR" | "GBP" | "USD" | "CAD" | "AUD" | "NOK" | "NZD" | "JPY" | "BRL";
export declare const isValidCurrency: (currency: string | undefined) => currency is ICurrencyCode;
export type CurrencyCodesOfCountry = typeof currencyCodesOfCountry;
export type CountryCode = keyof CurrencyCodesOfCountry;
