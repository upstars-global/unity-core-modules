import { getUnityConfig } from "../core/registry.js";
function init() {
  if (typeof window !== "undefined") {
    window._cio = window._cio || [];
    (function() {
      let a, b, c;
      a = function(f) {
        return function() {
          _cio.push([f].concat(Array.prototype.slice.call(arguments, 0)));
        };
      };
      b = ["load", "identify", "sidentify", "track", "page", "on", "off"];
      for (c = 0; c < b.length; c++) {
        _cio[b[c]] = a(b[c]);
      }
      let t = document.createElement("script");
      t.async = true;
      t.id = "cio-tracker";
      t.setAttribute("data-site-id", getUnityConfig("customerIO").siteId);
      t.setAttribute("data-use-array-params", "true");
      t.setAttribute("data-in-app-org-id", getUnityConfig("customerIO").organizationId);
      t.setAttribute("data-use-in-app", "true");
      t.src = "https://assets.customer.io/assets/track.js";
      setTimeout(() => {
        let s = document.getElementsByTagName("script")[0];
        s.parentNode.insertBefore(t, s);
      }, 6e4);
    })();
  }
}
function cioIdentify({ id: idUser, email, created_at: createdProfile, ...data }) {
  const created_at = new Date(createdProfile).getTime() / 1e3;
  _cio.identify({
    id: `${getUnityConfig("customerIO").productId}:${idUser}`,
    email,
    created_at,
    ...data
  });
}
function cioIdentifyUser(userInfo) {
  if (typeof window === "undefined") {
    return;
  }
  if (!window._cio) {
    init();
  }
  cioIdentify(userInfo);
}
export {
  cioIdentifyUser
};
//# sourceMappingURL=CustomerIO.js.map
