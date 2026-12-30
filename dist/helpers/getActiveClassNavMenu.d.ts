export interface IBadge {
    background: string;
    color: string;
    text: string;
}
export interface IItemMenu {
    title: string;
    routeName: string | null;
    externalUrl?: string;
    image?: string;
    badge?: IBadge;
    url?: string;
    to?: string;
    hide?: boolean;
    clickFn?: (item: IItemMenu) => void;
}
export declare const useGetActiveClass: () => {
    getActiveClass: (item: IItemMenu, isActive: any, hiddenItems?: string[]) => string[] | {
        active: boolean;
    };
};
