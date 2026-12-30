import { IJackpotItem } from "./api/DTO/jackpot";
export declare function loadJackpots(): Promise<IJackpotItem[] | void>;
export declare function getJackpotWinners(): Promise<void>;
