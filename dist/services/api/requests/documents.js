import { log } from "../../../controllers/Logger.js";
import { http } from "../http.js";
async function loadDocuments() {
  try {
    const { data } = await http().get("/api/player/documents");
    return data;
  } catch (err) {
    log.error("LOAD_DOCUMENTS_ERROR", err);
    throw err;
  }
}
async function uploadDocuments(file, description) {
  try {
    const bodyFormData = new FormData();
    bodyFormData.append("document[attachment]", file);
    bodyFormData.append("document[description]", description);
    const { data } = await http().post("/api/player/documents", bodyFormData, {
      headers: {
        "Accept": "multipart/form-data",
        "Content-Type": "multipart/form-data"
      }
    });
    return data;
  } catch (err) {
    log.error("UPLOAD_DOCUMENTS_ERROR", err);
    throw err;
  }
}
async function deleteDocument(id) {
  try {
    await http().delete(`/api/player/documents/${id}`);
  } catch (err) {
    log.error("DELETE_USER_DOC", err);
  }
}
export {
  deleteDocument,
  loadDocuments,
  uploadDocuments
};
//# sourceMappingURL=documents.js.map
