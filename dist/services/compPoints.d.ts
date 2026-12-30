import { CompPointRatesTypes } from "../models/enums/compPoints";
import { GameMode } from "../models/enums/gamesConsts";
import { IExchange, IRedeemableCards } from "./api/DTO/compPoints";
export declare function sortRates(list: IRedeemableCards[]): IRedeemableCards[];
export declare function exchangeBySlug(payload: Record<string, unknown>, slug: CompPointRatesTypes): Promise<void>;
export declare function loadRates(): Promise<void>;
export declare function getGameInfo(gameIds: string[], routeName: string): Promise<{
    name: string;
    params: {
        name: string;
        producer: string;
    };
    query: {
        mode: GameMode;
    };
} | null>;
export declare function loadUserCompPoints(): Promise<void>;
export declare function exchangeToMoney({ points, group, currency }: IExchange): Promise<void>;
export declare function loadRatesMoney(): Promise<void>;
