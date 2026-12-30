import { log } from "../controllers/Logger.js";
function parseJson(json, errorMessage = "PARSE_JSON_ERROR", id = "") {
  try {
    return JSON.parse(json);
  } catch (error) {
    if (error instanceof Error && id) {
      error.message = `${error.message}. Snippet id: ${id}`;
    }
    log.error(errorMessage, error);
  }
}
export {
  parseJson
};
//# sourceMappingURL=parseJson.js.map
