import { log } from "../Logger.js";
import { IndexedDBEvents } from "./consts.js";
const DEFAULT_TTL = 2 * 60 * 60 * 1e3;
class IndexedDBController {
  constructor(dbName, storeName) {
    this.dbName = dbName;
    this.storeName = storeName;
    if (typeof indexedDB !== "undefined") {
      this.openDB();
    } else {
      log.error("INDEXEDDB_ERROR", "indexedDB is not supported");
    }
  }
  db;
  eventTarget = new EventTarget();
  notifyDataChange(eventName = IndexedDBEvents.deleteData) {
    const event = new Event(eventName);
    this.eventTarget.dispatchEvent(event);
  }
  openDB() {
    const request = indexedDB.open(this.dbName);
    request.onupgradeneeded = (event) => {
      this.db = event.target.result;
      this.db.createObjectStore(this.storeName, { keyPath: "id" });
    };
    request.onsuccess = (event) => {
      this.db = event.target.result;
    };
    request.onerror = (event) => {
      log.error("OPENING_INDEXEDDB_ERROR", event);
    };
    setTimeout(() => this.scheduleMessageDeletion(), DEFAULT_TTL);
  }
  async saveData(key, data, ttl = DEFAULT_TTL) {
    const transaction = this.db?.transaction(this.storeName, "readwrite");
    const store = transaction?.objectStore(this.storeName);
    const existingDataRequest = store?.get(key);
    existingDataRequest?.addEventListener("success", () => {
      if (!existingDataRequest.result) {
        const dataToStore = { ...data, id: key, expiry: Date.now() + ttl };
        store?.add(dataToStore);
        setTimeout(() => this.deleteData(key), ttl);
      }
    });
  }
  async getData(key) {
    const transaction = this.db?.transaction(this.storeName, "readonly");
    const store = transaction?.objectStore(this.storeName);
    const request = store?.get(key);
    return new Promise((resolve, reject) => {
      request?.addEventListener("success", (event) => {
        resolve(event.target.result);
      });
      request?.addEventListener("error", (event) => {
        reject(event.target.error);
      });
    });
  }
  async getAllData() {
    await this.scheduleMessageDeletion();
    const transaction = this.db?.transaction(this.storeName, "readonly");
    const store = transaction?.objectStore(this.storeName);
    const request = store?.getAll();
    return new Promise(async (resolve, reject) => {
      request?.addEventListener("success", (event) => {
        resolve(event.target.result);
      });
      request?.addEventListener("error", (event) => {
        reject(event.target.error);
      });
    });
  }
  async deleteData(key) {
    const transaction = this.db?.transaction(this.storeName, "readwrite");
    const store = transaction?.objectStore(this.storeName);
    if (!store || !transaction) {
      return;
    }
    store.delete(key);
    await new Promise((resolve) => {
      transaction.oncomplete = () => resolve();
      this.notifyDataChange(IndexedDBEvents.deleteData);
    });
  }
  async clearAllData() {
    const transaction = this.db?.transaction(this.storeName, "readwrite");
    const store = transaction?.objectStore(this.storeName);
    store?.clear();
  }
  async scheduleMessageDeletion() {
    const transaction = this.db?.transaction(this.storeName, "readwrite");
    const store = transaction?.objectStore(this.storeName);
    if (!store || !transaction) {
      return;
    }
    const now = (/* @__PURE__ */ new Date()).getTime();
    store.openCursor().onsuccess = (event) => {
      const cursor = event.target.result;
      if (cursor) {
        const expirationTime = cursor.value.expiry || 0;
        if (expirationTime <= now) {
          store.delete(cursor.value.id);
        }
        cursor.continue();
      }
    };
    await new Promise((resolve) => {
      transaction.oncomplete = () => resolve();
    });
  }
}
export {
  IndexedDBController as default
};
//# sourceMappingURL=indexedDBCreator.js.map
