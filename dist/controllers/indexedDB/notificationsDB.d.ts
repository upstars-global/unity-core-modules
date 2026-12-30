import type { INotification } from "../../models/WSnotices";
import IndexedDBController from "./indexedDBCreator";
export declare function useNotificationDB(): {
    notificationDB: IndexedDBController<INotification> | undefined;
};
