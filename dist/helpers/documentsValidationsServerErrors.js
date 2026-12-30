function getFirstErrorMessage(errorData) {
  for (const key in errorData) {
    if (Array.isArray(errorData[key]) && errorData[key].length > 0) {
      return errorData[key][0].split(" ")[0].toUpperCase();
    }
  }
  return "Unknown error occurred";
}
export {
  getFirstErrorMessage
};
//# sourceMappingURL=documentsValidationsServerErrors.js.map
