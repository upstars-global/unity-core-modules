function isExistData(value) {
  const isEmptyObject = typeof value === "object" && value !== null && !Array.isArray(value) && Object.keys(value).length === 0;
  return value !== null && value !== void 0 && !isEmptyObject && (!Array.isArray(value) || value.length > 0);
}
export {
  isExistData
};
//# sourceMappingURL=isExistData.js.map
