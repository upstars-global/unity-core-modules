import type { INotification } from "../models/WSnotices";
export declare function parseNoticeText(data: {
    title: string;
}): {
    content: INotification["content"] | undefined;
} | {
    title: string;
};
