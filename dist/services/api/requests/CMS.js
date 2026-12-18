import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadCMSPagesReq(locale) {
  try {
    const { data } = await http({ locale }).get(`/api/cms/pages?l=${locale}`);
    return data;
  } catch (err) {
    log.error("LOAD_STATIC_PAGES_ERROR", err);
  }
}
async function loadCMSSnippetsReq(locale) {
  try {
    const { data } = await http({ locale }).get(`/api/cms/snippets?l=${locale}`);
    return data;
  } catch (err) {
    log.error("LOAD_STATIC_SNIPPETS_ERROR", err);
  }
}
async function loadAllFilesFromCMSReq(locale) {
  try {
    const { data } = await http({ locale }).get(`/api/cms/files?l=${locale}`);
    return data;
  } catch (err) {
    log.error("LOAD_ALL_FILES_ERROR", err);
    throw err;
  }
}
async function loadPageContentFromCmsReq(slugPage, locale) {
  try {
    const { data } = await http({ locale }).get(`/api/cms/pages/${slugPage}?l=${locale}`);
    return data;
  } catch (err) {
    log.error("LOAD_PAGE_CONTENT_FORM_CMS_REQ_ERROR", err);
    throw err;
  }
}
export {
  loadAllFilesFromCMSReq,
  loadCMSPagesReq,
  loadCMSSnippetsReq,
  loadPageContentFromCmsReq
};
//# sourceMappingURL=CMS.js.map
