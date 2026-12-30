import type { Composer, VueI18n } from "vue-i18n";
import type { LocaleName } from "./api/DTO/multilang";
export declare function loadLocales(): Promise<void>;
export declare function updateLocale({ lang }: {
    lang: LocaleName;
}): Promise<void>;
export declare function changeLocale(i18nInstance: VueI18n | Composer, locale: LocaleName): void;
