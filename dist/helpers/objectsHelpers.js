const getAllPaths = /* @__PURE__ */ (() => {
  function iterate(path, isArray, current, [key, value]) {
    const currentPath = [...path];
    if (isArray) {
      currentPath.push(`${currentPath.pop()}[${key}]`);
    } else {
      currentPath.push(key);
    }
    if (typeof value === "object" && value !== null) {
      return [
        ...current,
        ...iterateObject(value, currentPath)
      ];
    }
    return [
      ...current,
      currentPath.join(".")
    ];
  }
  function iterateObject(obj, path = []) {
    return Object.entries(obj).reduce(
      iterate.bind(null, path, Array.isArray(obj)),
      []
    );
  }
  return iterateObject;
})();
const concatValues = (values) => Object.values(values).join("");
export {
  concatValues,
  getAllPaths
};
//# sourceMappingURL=objectsHelpers.js.map
