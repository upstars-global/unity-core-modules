import { useRoute } from "vue-router";
import { ROUTE_NAMES } from "../consts/routeNames.js";
const useGetActiveClass = () => {
  const $route = useRoute();
  function getActiveClass(item, isActive, hiddenItems = []) {
    if (hiddenItems.includes(item.title)) {
      return ["item-hidden"];
    }
    let active = isActive;
    if (!$route) {
      return { active };
    }
    item.routeName = item.routeName || null;
    if (item.routeName === ROUTE_NAMES.main) {
      active = $route.fullPath === "/" || $route.fullPath.startsWith("/categories") || $route.fullPath.startsWith("/games");
    }
    if (item.routeName === ROUTE_NAMES.categoryPokiesAll) {
      active = $route.fullPath.startsWith("/pokies");
    }
    if (item.routeName === ROUTE_NAMES.categoryLiveAll) {
      active = $route.fullPath.startsWith("/live");
    }
    if (item.routeName === ROUTE_NAMES.arena || item.routeName === ROUTE_NAMES.action || item.routeName === ROUTE_NAMES.tournaments) {
      const currentRoute = $route.fullPath;
      active = (currentRoute.startsWith("/arena") || currentRoute.startsWith("/promo") || currentRoute.startsWith("/tournaments") || currentRoute.startsWith("/quests")) && currentRoute !== "/promotions" || currentRoute.startsWith("/leaderboard");
    }
    return { active };
  }
  return {
    getActiveClass
  };
};
export {
  useGetActiveClass
};
//# sourceMappingURL=getActiveClassNavMenu.js.map
