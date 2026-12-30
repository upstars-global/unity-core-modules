function getErrorMessage(baseErrorMessage) {
  if (typeof baseErrorMessage === "string") {
    return baseErrorMessage;
  }
  if (Array.isArray(baseErrorMessage)) {
    return baseErrorMessage[0];
  }
  return Object.values(baseErrorMessage)[0];
}
export {
  getErrorMessage
};
//# sourceMappingURL=formErrorMessageHelper.js.map
