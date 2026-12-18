export declare enum Widgets {
    rocketMart = "rocketMart",
    adventures = "adventures",
    lootBox = "lootBox",
    quest = "quest",
    activityHub = "activityHub",
    sportsAdvent = "sportsAdvent"
}
export interface MainWidgetItem {
    name: string;
    image: string;
    type: Widgets;
    counter?: number;
    isNew?: boolean;
    frontend_identifier?: string;
    isActivePage?: boolean;
    hidden?: boolean;
}
export interface IMainWidgetConfigItem {
    name: string;
    type: string;
    image: string;
    previewImage?: string;
    isNew?: boolean;
    hidden?: boolean;
}
export interface IMainWidgetConfig {
    preview?: string[];
    widgets: IMainWidgetConfigItem[];
}
declare const _default: {};
export default _default;
