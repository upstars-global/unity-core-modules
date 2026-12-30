import { ROUTE_NAMES } from "../consts/routeNames.js";
import { CUSTOM_PAGE_TYPE, TOP_MENU_TYPE, BOTTOM_MENU, PAGE } from "../consts/staticPages.js";
function getPage(page) {
  return {
    slug: page.path,
    url: `/${page.path}`,
    hidden: false,
    pageType: "static",
    ...page
  };
}
function prepareMapStaticPages(pages) {
  const filteredPages = [];
  function recursivePreparePages(childPages) {
    childPages.forEach((childPage) => {
      const result = getPage(childPage);
      if (result) {
        filteredPages.push(result);
      }
      if (childPage.children) {
        recursivePreparePages(childPage.children);
      }
    });
  }
  recursivePreparePages(pages);
  return filteredPages;
}
const STATIC_PAGE_CATEGORIES = [CUSTOM_PAGE_TYPE, TOP_MENU_TYPE, BOTTOM_MENU, PAGE];
function filterStaticPages(allPages) {
  return allPages.filter((page) => {
    return page.categories.some((categoryItem) => {
      return STATIC_PAGE_CATEGORIES.includes(categoryItem);
    });
  });
}
function resolveUrlFromRoute(route) {
  if (route?.meta?.metaUrl) {
    return route.meta.metaUrl;
  }
  if (route?.name === ROUTE_NAMES.main) {
    return "/home";
  }
  return route?.path ?? "";
}
function normalizeUrl(url) {
  return url.replace(/^\/+|\/+$/g, "");
}
export {
  filterStaticPages,
  normalizeUrl,
  prepareMapStaticPages,
  resolveUrlFromRoute
};
//# sourceMappingURL=staticPages.js.map
