export declare class EmailServiceType {
    private _image;
    private _link;
    private _domain;
    private _normalizeDomain;
    /**
     * Email service
     * @param {String | String[]} domain Value or list of service domains
     * @param {String} img Link for email service instruction image
     * @param {String} link Link to email service
     * */
    constructor(domain: string | string[], img: string, link: string);
    /**
     * Normalize domain by adding @ at beginning and . at end
     * @param {String} domain Domain for normalizing
     * @returns {String} Normalized domain
     * */
    normalizeDomain(domain: string): string;
    set domain(value: string | string[]);
    get domain(): string | string[];
    get image(): string;
    get link(): string;
    /**
     * Handles the email address to check the domain for coincidence
     * @param {String} email Email for check
     * @returns {Boolean}
     * */
    match(email: string): boolean;
}
