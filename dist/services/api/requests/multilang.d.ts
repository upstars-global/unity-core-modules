import { LocaleName, Locales } from "../DTO/multilang";
export declare function loadLocalesReq(query?: string): Promise<Locales>;
export declare function updateLocalesReq({ locale }: {
    locale: LocaleName;
}): Promise<unknown>;
