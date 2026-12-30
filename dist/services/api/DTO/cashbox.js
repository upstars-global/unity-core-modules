var ActionsTransaction = /* @__PURE__ */ ((ActionsTransaction2) => {
  ActionsTransaction2["DEPOSIT"] = "deposit";
  ActionsTransaction2["CASHOUT"] = "cashout";
  return ActionsTransaction2;
})(ActionsTransaction || {});
var TypeSystemPayment = /* @__PURE__ */ ((TypeSystemPayment2) => {
  TypeSystemPayment2["TYPE_SYSTEM_PAYMENT"] = "PAYMENT";
  TypeSystemPayment2["TYPE_SYSTEM_PAYOUT"] = "PAYOUT";
  return TypeSystemPayment2;
})(TypeSystemPayment || {});
var IPlayerPaymentState = /* @__PURE__ */ ((IPlayerPaymentState2) => {
  IPlayerPaymentState2["canceled"] = "canceled";
  IPlayerPaymentState2["declined"] = "declined";
  IPlayerPaymentState2["rejected"] = "rejected";
  IPlayerPaymentState2["recalled"] = "recalled";
  IPlayerPaymentState2["succeeded"] = "succeeded";
  IPlayerPaymentState2["pending"] = "pending";
  IPlayerPaymentState2["processing"] = "processing";
  IPlayerPaymentState2["reserved"] = "reserved";
  return IPlayerPaymentState2;
})(IPlayerPaymentState || {});
const cashbox = {};
export {
  ActionsTransaction,
  IPlayerPaymentState,
  TypeSystemPayment,
  cashbox as default
};
//# sourceMappingURL=cashbox.js.map
