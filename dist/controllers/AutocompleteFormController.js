import { isServer } from "../helpers/ssrHelpers.js";
import { log } from "./Logger.js";
const LOCAL_STORAGE_NAME = "autocomplete_form";
var AUTOCOMPLETE_FORM_NAME = /* @__PURE__ */ ((AUTOCOMPLETE_FORM_NAME2) => {
  AUTOCOMPLETE_FORM_NAME2["GLOBAL"] = "global";
  AUTOCOMPLETE_FORM_NAME2["LOGIN"] = "login";
  AUTOCOMPLETE_FORM_NAME2["REGISTRATION"] = "registration";
  return AUTOCOMPLETE_FORM_NAME2;
})(AUTOCOMPLETE_FORM_NAME || {});
function getAutocompleteForm(fieldName) {
  if (!isServer) {
    const currentData = localStorage.getItem(LOCAL_STORAGE_NAME);
    try {
      if (currentData) {
        if (fieldName) {
          return JSON.parse(currentData)[fieldName];
        }
        return JSON.parse(currentData);
      }
    } catch (error) {
      log.error("ERROR_JSON_PARSE_AUTOCOMPLETE_FORM", error);
      return {};
    }
  }
  return {};
}
function setAutocompleteField(formName, fieldValue) {
  if (!isServer) {
    const currentDataCommon = getAutocompleteForm();
    const currentDataForm = getAutocompleteForm(formName);
    const newData = {
      ...currentDataCommon,
      [formName]: {
        ...currentDataForm,
        ...fieldValue
      }
    };
    localStorage.setItem(LOCAL_STORAGE_NAME, JSON.stringify(newData));
  }
}
function clearAllAutocompleteForm() {
  if (!isServer) {
    localStorage.removeItem(LOCAL_STORAGE_NAME);
  }
}
function removeCurrentAutocompleteForm(formName) {
  if (!isServer) {
    const currentData = getAutocompleteForm() || {};
    if (currentData[formName]) {
      delete currentData[formName];
      localStorage.setItem(LOCAL_STORAGE_NAME, JSON.stringify(currentData));
    }
  }
}
export {
  AUTOCOMPLETE_FORM_NAME,
  LOCAL_STORAGE_NAME,
  clearAllAutocompleteForm,
  getAutocompleteForm,
  removeCurrentAutocompleteForm,
  setAutocompleteField
};
//# sourceMappingURL=AutocompleteFormController.js.map
