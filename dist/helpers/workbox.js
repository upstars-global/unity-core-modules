import { getUnityConfig } from "../core/registry.js";
import { getDefaultLocaleByHostname } from "./getDefaultLocaleByHostname.js";
function getPathLocale(pathname) {
  const [, lang] = pathname.split("/");
  return Object.values(getUnityConfig("locales").locales).includes(lang) ? lang : null;
}
function localeHostname(url, savedLoc) {
  const pathLoc = getPathLocale(url.pathname);
  const hostLoc = getDefaultLocaleByHostname();
  const reqLoc = pathLoc || hostLoc;
  if (savedLoc === hostLoc && hostLoc === pathLoc) {
    return {
      status: 301,
      url: url.pathname.replace(`/${pathLoc}`, "")
    };
  }
  if (savedLoc === reqLoc) {
    return {
      status: 200,
      url: ""
    };
  }
  if (savedLoc === hostLoc) {
    return {
      status: 302,
      url: url.pathname.replace(`/${pathLoc}`, "")
    };
  }
  if (pathLoc) {
    return {
      status: 302,
      url: url.pathname.replace(pathLoc, savedLoc)
    };
  }
  if (url.pathname === "/") {
    return {
      status: 302,
      url: `/${savedLoc}`
    };
  }
  return {
    status: 302,
    url: `/${savedLoc}${url.pathname}`
  };
}
function getResponseConfig(url, savedLoc) {
  const config = localeHostname(url, savedLoc);
  return {
    status: config.status,
    url: `${url.origin}${config.url}${url.search}`
  };
}
export {
  getResponseConfig,
  localeHostname
};
//# sourceMappingURL=workbox.js.map
