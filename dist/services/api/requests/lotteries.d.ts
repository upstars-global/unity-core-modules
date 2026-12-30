import { ILotteriesItem, ILotteriesList, ILotteriesStatusesItem, ILotteriesStatusesList } from "../DTO/lotteriesDTO";
export declare function loadLotteriesListReq(): Promise<ILotteriesList | undefined>;
export declare function loadLotteriesStatusesReq(): Promise<ILotteriesStatusesList | undefined>;
export declare function getLotteryByIDReq(id: number): Promise<ILotteriesItem | undefined>;
export declare function getLotteryStatusByIDReq(id: number): Promise<ILotteriesStatusesItem | undefined>;
