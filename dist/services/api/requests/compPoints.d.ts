import type { CompPointRatesTypes } from "../../../models/enums/compPoints";
import { type ICompPoints, type IExchange, type IExchangeMoneyRate } from "../DTO/compPoints";
export declare function exchangeToMoneyReq(exchange: IExchange): Promise<void>;
export declare function loadRatesMoneyReq(): Promise<IExchangeMoneyRate[] | undefined>;
export declare function loadUserCompPointsReq(): Promise<ICompPoints | undefined>;
export declare function loadCompPointRateBySlug(slug: CompPointRatesTypes): Promise<{
    type: CompPointRatesTypes;
    group: string;
    title: string;
    rate: {
        points: number;
        freespins_count?: number;
    };
    rates: import("../..").IMoneyRate[];
    games: string[];
    wager: number;
}[] | undefined>;
export declare function exchangeCompPointRateBySlug(slug: string, payload: unknown): Promise<unknown>;
