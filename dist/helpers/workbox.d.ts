interface IResConfig {
    status: 200 | 301 | 302;
    url: string;
}
export declare function localeHostname(url: URL, savedLoc: string): IResConfig;
export declare function getResponseConfig(url: URL, savedLoc: string): IResConfig;
export {};
