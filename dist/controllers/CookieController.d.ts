export type ICookieOptions = {
    expires?: string | number | Date;
    path?: string;
    "path=/"?: boolean;
    domain?: string;
    secure?: boolean;
    sameSite?: string;
};
export declare const CookieController: {
    get: (name: string) => string | undefined;
    set: (name: string, val: string, opts: ICookieOptions) => void;
};
