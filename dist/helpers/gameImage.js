import { getUnityConfig } from "../core/registry.js";
function getGameImagePath(item) {
  return `${getUnityConfig("games").cdnImageBasePath}${item}.png`;
}
function getGameCategoryImagePath(categorySlug) {
  if (!categorySlug) {
    return null;
  }
  return `${getUnityConfig("games").cdnImageBasePath}logo-categories/${categorySlug}.svg`;
}
export {
  getGameCategoryImagePath,
  getGameImagePath
};
//# sourceMappingURL=gameImage.js.map
