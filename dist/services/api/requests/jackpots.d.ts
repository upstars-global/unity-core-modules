import { IJackpotWinner } from "../../../models/winner";
import { IJackpotItem } from "../DTO/jackpot";
export declare function loadJackpotsList(): Promise<IJackpotItem[] | void>;
export declare function getJackpotWinnersReq(): Promise<IJackpotWinner[] | undefined>;
