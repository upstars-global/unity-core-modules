import { getAffiliateToCookie } from "../controllers/affiliateParam.js";
function getAffiliate($router) {
  return $router?.currentRoute?.value?.query?.stag || getAffiliateToCookie() || "not set";
}
export {
  getAffiliate
};
//# sourceMappingURL=getAffiliate.js.map
