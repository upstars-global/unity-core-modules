const isApiError = (error) => {
  return typeof error === "object" && error !== null && "response" in error;
};
export {
  isApiError
};
//# sourceMappingURL=apiErrors.js.map
