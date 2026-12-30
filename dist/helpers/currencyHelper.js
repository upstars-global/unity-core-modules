const CODE_ETH = "ETH";
const CODE_LTC = "LTC";
const CODE_BTC = "BTC";
const MILLI_COUNT = 1e-3;
const MICRO_COUNT = 1e-6;
const SYMBOL_MILLI = "m";
const SYMBOL_MICRO = "µ";
const COUNT_SATOSHI_BY_CURRENCY = {
  [CODE_ETH]: MILLI_COUNT,
  [CODE_LTC]: MILLI_COUNT,
  [CODE_BTC]: MICRO_COUNT
};
const SYMBOL_SATOSHI_BY_CURRENCY = {
  [CODE_ETH]: SYMBOL_MILLI,
  [CODE_LTC]: SYMBOL_MILLI,
  [CODE_BTC]: SYMBOL_MICRO
};
const currencyView = (value, currency, toCeil = false, subUntil = 1, maxFractionDigits = 8, transformCrypto = true) => {
  let normalizeValue = Number(value);
  if (isNaN(normalizeValue)) {
    return `${value} ${currency || ""}`;
  }
  normalizeValue = toCeil ? Math.ceil(normalizeValue / subUntil) : normalizeValue / subUntil;
  if (currency) {
    let countCurrency = 1;
    let prefixCurrency = "";
    if (transformCrypto) {
      countCurrency = COUNT_SATOSHI_BY_CURRENCY[currency] || 1;
      prefixCurrency = SYMBOL_SATOSHI_BY_CURRENCY[currency] || "";
    }
    return `${(normalizeValue / countCurrency).toLocaleString(
      void 0,
      { maximumFractionDigits: maxFractionDigits }
    )} ${prefixCurrency}${currency}`;
  }
  return normalizeValue.toLocaleString(void 0, { maximumFractionDigits: maxFractionDigits });
};
const sanitizeNumber = (num, separator = ",") => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator);
};
const parseFloatFromString = (value = "") => parseFloat(value.replace(/[^\d.]+/g, ""));
export {
  COUNT_SATOSHI_BY_CURRENCY,
  currencyView,
  parseFloatFromString,
  sanitizeNumber
};
//# sourceMappingURL=currencyHelper.js.map
