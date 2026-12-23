import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { getUnityConfig } from "../core/registry.js";
import { getLocale } from "../helpers/localeInCookies.js";
const useMultilangStore = defineStore("multilang", () => {
  const locales = ref([]);
  const locale = ref("");
  const geo = ref("");
  const country = ref("");
  const localesConfig = getUnityConfig("locales");
  const defaultCountry = ref(localesConfig.defaultCountry);
  const defaultLocaleByCountry = ref(localesConfig.defaultLocaleByCountry);
  const getDefaultLang = computed(() => {
    const {
      [country.value]: mainLocale,
      default: defaultLocale
    } = defaultLocaleByCountry.value;
    return mainLocale || defaultLocale;
  });
  const getUserLocale = computed(() => {
    const cookieLocale = getLocale();
    const activeCookieLocale = cookieLocale && localesConfig.availableLocales[cookieLocale] ? cookieLocale : "";
    return activeCookieLocale || locale.value || getDefaultLang.value;
  });
  const getUserGeo = computed(() => {
    return geo.value || defaultCountry.value;
  });
  function setDefaultParams(data) {
    defaultCountry.value = data.defaultCountry;
    defaultLocaleByCountry.value = data.defaultLocaleByCountry;
  }
  function setLocale(localeName) {
    locale.value = localeName;
  }
  function setLocales(data) {
    locales.value = data;
  }
  return {
    locales,
    geo,
    locale,
    country,
    getDefaultLang,
    getUserLocale,
    getUserGeo,
    setDefaultParams,
    setLocale,
    setLocales
  };
});
export {
  useMultilangStore
};
//# sourceMappingURL=multilang.js.map
