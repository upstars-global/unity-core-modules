import { inIframe } from "./iframeHelpers.js";
function redirectToLang(lang, defaultLang, enableLocales) {
  if (typeof window === "undefined" || inIframe()) {
    return;
  }
  const originalUrl = window.location.pathname + window.location.search;
  const urlLang = originalUrl.split("/")[1];
  if (lang === urlLang) {
    return;
  }
  const urlLangInEnableLocale = enableLocales?.find((item) => {
    return item.code === urlLang;
  });
  if (urlLangInEnableLocale) {
    if (lang === defaultLang) {
      window.location.href = originalUrl.replace(/\/[a-z]{2}-?[A-Z]{0,2}\/?/, "/");
    } else {
      window.location.href = originalUrl.replace(urlLang, lang);
    }
  } else if (lang !== defaultLang) {
    window.location.href = `/${lang}${originalUrl}`;
  }
}
export {
  redirectToLang
};
//# sourceMappingURL=redirectToLang.js.map
