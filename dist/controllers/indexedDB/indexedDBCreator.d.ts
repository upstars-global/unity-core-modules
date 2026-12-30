type keyType = string | number;
export default class IndexedDBController<T> {
    private dbName;
    private storeName;
    private db;
    eventTarget: EventTarget;
    constructor(dbName: string, storeName: string);
    private notifyDataChange;
    private openDB;
    saveData(key: keyType, data: T, ttl?: number): Promise<void>;
    getData(key: keyType): Promise<T | undefined>;
    getAllData(): Promise<T[] | undefined>;
    deleteData(key: keyType): Promise<void>;
    clearAllData(): Promise<void>;
    scheduleMessageDeletion(): Promise<void>;
}
export {};
