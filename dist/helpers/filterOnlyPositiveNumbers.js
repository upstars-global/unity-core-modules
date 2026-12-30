function filterOnlyPositiveNumbers(val) {
  return val.replace(/,/g, ".").replace(/\.(?=.*\.)/g, "").replace(/[^0-9.]/g, "").replace(/^0+(?=\d)/, "");
}
export {
  filterOnlyPositiveNumbers as default
};
//# sourceMappingURL=filterOnlyPositiveNumbers.js.map
