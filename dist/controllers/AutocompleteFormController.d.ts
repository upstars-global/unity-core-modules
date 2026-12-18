export declare const LOCAL_STORAGE_NAME = "autocomplete_form";
export declare enum AUTOCOMPLETE_FORM_NAME {
    GLOBAL = "global",
    LOGIN = "login",
    REGISTRATION = "registration"
}
export type IAutocompleteField = {
    [fieldName: string]: string;
};
export type IAutocompleteForm = {
    [formName in AUTOCOMPLETE_FORM_NAME]: IAutocompleteField;
} | Record<string, never>;
export declare function getAutocompleteForm(fieldName?: AUTOCOMPLETE_FORM_NAME): IAutocompleteForm;
export declare function setAutocompleteField(formName: AUTOCOMPLETE_FORM_NAME, fieldValue: IAutocompleteField): void;
export declare function clearAllAutocompleteForm(): void;
export declare function removeCurrentAutocompleteForm(formName: AUTOCOMPLETE_FORM_NAME): void;
