function replaceStringHelper({ template, replaceString, replaceValue }) {
  const regExp = new RegExp(replaceString, "g");
  if (typeof template === "object") {
    return JSON.parse(JSON.stringify(template).replace(regExp, replaceValue));
  } else if (typeof template === "string") {
    return template.replace(regExp, replaceValue);
  }
  return template;
}
function replaceCurrentYearPlaceholder(template) {
  return replaceStringHelper({
    template,
    replaceString: "{current_year}",
    replaceValue: (/* @__PURE__ */ new Date()).getFullYear().toString()
  });
}
export {
  replaceStringHelper as default,
  replaceCurrentYearPlaceholder
};
//# sourceMappingURL=replaceStringHelper.js.map
