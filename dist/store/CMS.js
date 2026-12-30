import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { enableCategoriesPage } from "../consts/cms.js";
import { replaceCurrentYearPlaceholder } from "../helpers/replaceStringHelper.js";
const useCMS = defineStore("CMS", () => {
  const staticPages = ref([]);
  const snippets = ref([]);
  const currentStaticPage = ref();
  const contentCurrentPage = ref({});
  const seoMeta = ref({});
  const seoCurrentDescription = ref("");
  const inflight = /* @__PURE__ */ new Map();
  const noIndex = ref(false);
  const getStaticPages = computed(() => {
    return staticPages.value.filter((page) => {
      return page.categories.some((pageCategory) => {
        return enableCategoriesPage.includes(pageCategory);
      });
    });
  });
  const hasStaticPageInCMS = (slug) => {
    return staticPages.value.some((page) => {
      return page.slug === slug || page.url === slug;
    });
  };
  const getStaticPageBySlug = (slug) => {
    return getStaticPages.value.find((page) => {
      return page.slug === slug;
    });
  };
  const getUnhiddenStaticPages = computed(() => {
    return staticPages.value.filter((page) => {
      return !page.hidden;
    });
  });
  const getSeoMainPageFooter = computed(() => {
    const snippetsId = "footer-content";
    const template = (snippets.value && snippets.value.find((item) => {
      return item.id === snippetsId;
    }) || {}).content;
    return replaceCurrentYearPlaceholder(template);
  });
  function setSeoMeta({ meta, url }) {
    if (meta && meta.metaTitle) {
      seoMeta.value = { ...seoMeta.value, [url]: meta };
    }
  }
  function setPageContent({ page, url }) {
    contentCurrentPage.value[url] = page;
  }
  function setCurrentStaticPage(page) {
    currentStaticPage.value = page;
  }
  function ensureStaticIfReady(slug) {
    if (staticPages.value.length && !hasStaticPageInCMS(slug)) {
      return `${slug} page is not StaticPages`;
    }
    return;
  }
  function setCurrentPageSeoDescription(description) {
    seoCurrentDescription.value = description;
  }
  function setNoIndex(noIndexData) {
    noIndex.value = noIndexData;
  }
  function setStaticPages(pages) {
    staticPages.value = pages;
  }
  function setSnippets(snippetsData) {
    snippets.value = snippetsData;
  }
  return {
    staticPages,
    snippets,
    inflight,
    setStaticPages,
    setSnippets,
    setCurrentStaticPage,
    currentStaticPage,
    contentCurrentPage,
    setPageContent,
    setSeoMeta,
    seoMeta,
    getStaticPageBySlug,
    getUnhiddenStaticPages,
    getSeoMainPageFooter,
    ensureStaticIfReady,
    seoCurrentDescription,
    setCurrentPageSeoDescription,
    noIndex,
    setNoIndex
  };
});
export {
  useCMS
};
//# sourceMappingURL=CMS.js.map
