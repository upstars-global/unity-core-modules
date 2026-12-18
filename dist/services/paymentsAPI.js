function usePaymentsAPI() {
  function isExistPaymentsAPI() {
    return typeof window.PaymentsAPI !== "undefined";
  }
  function getPaymentMethods(currency, paymentAction) {
    return window.PaymentsAPI.getMethods({ currency, paymentAction });
  }
  function getPaymentMethodFields(payload) {
    return window.PaymentsAPI.getMethodFields(payload);
  }
  async function resetCache() {
    await window.PaymentsAPI.resetCache();
  }
  return {
    getPaymentMethods,
    getPaymentMethodFields,
    resetCache,
    isExistPaymentsAPI
  };
}
export {
  usePaymentsAPI
};
//# sourceMappingURL=paymentsAPI.js.map
