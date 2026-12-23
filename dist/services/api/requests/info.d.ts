import { ICountries, ICryptoExchangeRates, ICurrencies, IProjectInfo } from "../DTO/info";
export declare function loadCountriesReq(): Promise<ICountries[] | undefined>;
export declare function loadCurrenciesReq(): Promise<ICurrencies[] | undefined>;
export declare function loadProjectInfoReq(): Promise<IProjectInfo | undefined>;
export declare function loadCryptoExchangeRatesReq(): Promise<ICryptoExchangeRates | undefined>;
