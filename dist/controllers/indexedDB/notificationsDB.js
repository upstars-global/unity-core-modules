import { isServer } from "../../helpers/ssrHelpers.js";
import { IndexedDBNames, IndexedDBStoreNames } from "./consts.js";
import IndexedDBController from "./indexedDBCreator.js";
function useNotificationDB() {
  let notificationDB = void 0;
  if (!isServer) {
    notificationDB = new IndexedDBController(
      IndexedDBNames.notifications,
      IndexedDBStoreNames.notifyList
    );
  }
  return {
    notificationDB
  };
}
export {
  useNotificationDB
};
//# sourceMappingURL=notificationsDB.js.map
