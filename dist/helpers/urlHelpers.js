import { isServer } from "./ssrHelpers.js";
function getUrlSearchParams() {
  if (isServer) {
    return;
  }
  return new URLSearchParams(window.location.search);
}
export {
  getUrlSearchParams
};
//# sourceMappingURL=urlHelpers.js.map
