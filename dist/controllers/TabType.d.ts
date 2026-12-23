export declare class TabType {
    name: string;
    private title;
    constructor(name?: string, title?: string);
}
export declare class TabsType {
    name: string;
    list: TabType[];
    private _active;
    constructor(name: string, list: TabType[], active: TabType | unknown);
    get active(): TabType | unknown;
    set active(tab: TabType | unknown);
}
