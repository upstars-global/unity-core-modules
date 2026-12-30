import { filterStaticPages } from "../helpers/staticPages.js";
function generateStaticRoutes(routerData, staticPageComp) {
  if (routerData) {
    let staticPagesData = routerData;
    if (routerData?.CMS?.staticPages) {
      staticPagesData = routerData.CMS.staticPages;
    }
    const pages = [];
    filterStaticPages(staticPagesData).forEach((staticPage) => {
      pages.push(
        {
          path: staticPage.slug,
          name: staticPage.slug,
          component: staticPageComp,
          props: () => {
            return { ...staticPage };
          }
        }
      );
    });
    return pages;
  }
  return [];
}
function getStaticRoutes(routerData, staticPageComp) {
  return [
    {
      path: "/",
      children: generateStaticRoutes(routerData, staticPageComp)
    }
  ];
}
export {
  generateStaticRoutes,
  getStaticRoutes
};
//# sourceMappingURL=RouterController.js.map
