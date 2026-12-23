import { storeToRefs } from "pinia";
import { BANNER_CATEGORY_TERMS_CONDITIONS } from "../consts/banners.js";
import { log } from "../controllers/Logger.js";
import { getUnityConfig } from "../core/registry.js";
import { isExistData } from "../helpers/isExistData.js";
import { normalizeCmsHtml } from "../helpers/normalizeCmsHtml.js";
import { replaceCurrentYearPlaceholder } from "../helpers/replaceStringHelper.js";
import { prepareMapStaticPages, normalizeUrl, resolveUrlFromRoute } from "../helpers/staticPages.js";
import { CurrentPage } from "../models/CMS.js";
import { useBannerStore } from "../store/banners.js";
import { useCMS } from "../store/CMS.js";
import { useMultilangStore } from "../store/multilang.js";
import { loadPageContentFromCmsReq, loadAllFilesFromCMSReq, loadCMSSnippetsReq, loadCMSPagesReq } from "./api/requests/CMS.js";
async function loadStaticPages({ reload } = { reload: false }) {
  try {
    const cmsStore = useCMS();
    const { staticPages } = storeToRefs(cmsStore);
    const { getUserLocale } = storeToRefs(useMultilangStore());
    if (isExistData(staticPages.value) && !reload) {
      return staticPages.value;
    }
    const pages = await loadCMSPagesReq(getUserLocale.value);
    if (pages?.length) {
      cmsStore.setStaticPages(prepareMapStaticPages(pages));
      return pages;
    }
    throw new Error(`pages.length < 1, pages = ${pages}`);
  } catch (err) {
    log.error("STORE_LOAD_STATIC_PAGES_ERROR", err);
  }
}
async function loadCMSSnippets({ reload = false } = {}) {
  const cmsStore = useCMS();
  const { snippets } = storeToRefs(cmsStore);
  const { getUserLocale } = storeToRefs(useMultilangStore());
  if (!reload && isExistData(snippets.value)) {
    return snippets.value;
  }
  const data = await loadCMSSnippetsReq(getUserLocale.value);
  if (data) {
    cmsStore.setSnippets(data);
  }
  return data;
}
async function fetchCmsPageOnce(slug, locale) {
  const { inflight } = useCMS();
  const existingPromise = inflight.get(slug);
  if (existingPromise) {
    return existingPromise;
  }
  const promise = loadPageContentFromCmsReq(slug, locale).finally(() => {
    setTimeout(() => inflight.delete(slug), 150);
  });
  inflight.set(slug, promise);
  return promise;
}
function isExplicitStaticPageSource(source) {
  return typeof source !== "string" && "slug" in source;
}
function resolveStaticPageSource(source, seoUrl) {
  if (isExplicitStaticPageSource(source)) {
    return {
      slug: normalizeUrl(source.slug),
      seoUrl: source.seoUrl || seoUrl || normalizeUrl(source.slug)
    };
  }
  const url = typeof source === "string" ? source : resolveUrlFromRoute(source);
  const slug = normalizeUrl(url);
  return {
    slug,
    seoUrl: seoUrl || (typeof source === "string" ? slug : url)
  };
}
function buildMetaSEO(data, locale) {
  const blocks = data.blocks;
  if (blocks) {
    return {
      metaTitle: blocks.title,
      metaDescription: blocks.description,
      content: data.content,
      json: blocks.json
    };
  }
  const fallback = getUnityConfig("cms").metaDataSSR(locale);
  return {
    metaTitle: fallback?.title,
    metaDescription: fallback?.description,
    content: fallback?.content
  };
}
async function loadCurrentStaticPage(source, seoUrl) {
  const cmsStore = useCMS();
  const { contentCurrentPage, seoMeta } = storeToRefs(cmsStore);
  const { getUserLocale } = storeToRefs(useMultilangStore());
  const { slug, seoUrl: resolvedSeoUrl } = resolveStaticPageSource(source, seoUrl);
  cmsStore.setCurrentStaticPage(null);
  const staticErr = cmsStore.ensureStaticIfReady(slug);
  if (staticErr) {
    return staticErr;
  }
  const cached = contentCurrentPage.value[slug];
  if (cached) {
    cmsStore.setCurrentStaticPage(cached);
    if (!seoMeta.value[resolvedSeoUrl]) {
      cmsStore.setSeoMeta({ meta: seoMeta.value[slug] || cached.meta, url: resolvedSeoUrl });
    }
    return cached;
  }
  try {
    const data = await fetchCmsPageOnce(slug, getUserLocale.value);
    if (!data) {
      return `${slug} page is not found`;
    }
    const normalizedData = {
      ...data,
      content: await normalizeCmsHtml(data.content),
      blocks: data.blocks ? {
        ...data.blocks,
        "content-main": await normalizeCmsHtml(data.blocks["content-main"])
      } : data.blocks
    };
    const page = replaceCurrentYearPlaceholder(new CurrentPage(normalizedData));
    const meta = replaceCurrentYearPlaceholder(buildMetaSEO(normalizedData, getUserLocale.value));
    cmsStore.setCurrentStaticPage(page);
    cmsStore.setPageContent({ page, url: slug });
    cmsStore.setSeoMeta({ meta, url: resolvedSeoUrl });
    return page;
  } catch (err) {
    log.error("LOAD_CURRENT_STATIC_PAGE", err);
    throw err;
  }
}
async function loadCMSPages() {
  const { getUserLocale } = storeToRefs(useMultilangStore());
  const bannerStore = useBannerStore();
  const { termsFiles } = storeToRefs(bannerStore);
  if (termsFiles.value.length) {
    return;
  }
  const filesCMS = await loadAllFilesFromCMSReq(getUserLocale.value);
  const filteredFiles = filesCMS.filter((file) => file.categories.includes(BANNER_CATEGORY_TERMS_CONDITIONS));
  bannerStore.setTermsFiles(filteredFiles);
  return filesCMS;
}
export {
  fetchCmsPageOnce,
  loadCMSPages,
  loadCMSSnippets,
  loadCurrentStaticPage,
  loadStaticPages
};
//# sourceMappingURL=CMS.js.map
