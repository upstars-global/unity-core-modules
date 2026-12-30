import { currencyCodes, currencyCodesOfCountry } from "../models/enums/currencies.js";
const currencyOfCountry = (country) => {
  return currencyCodesOfCountry[country];
};
const isValidCurrency = (currency) => {
  return currency ? currencyCodes.includes(currency) : false;
};
export {
  currencyOfCountry,
  isValidCurrency
};
//# sourceMappingURL=currencyOfCountry.js.map
