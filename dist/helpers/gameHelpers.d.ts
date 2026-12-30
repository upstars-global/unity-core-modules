import type { IGamesAliasesConfig } from "../models/configs";
import type { ICollectionItem, IDisabledGamesProvider, IGame, IGamesProvider } from "../models/game";
import { GameDisableGeoStatus, IEnabledGames } from "../models/game";
type IFindGameParams = {
    producer: string;
    seoTitle: string;
};
export interface IGameBadge {
    [key: string]: string;
}
interface IGameReal {
    id: number;
    jackpot?: number;
}
declare enum screenTypes {
    Desktop = "desktop",
    Mobile = "mobile"
}
export interface IGameItem extends IGame {
    id: string | number;
    preview: string;
    slug: string;
    name: string;
    badges: IGameBadge[];
    categories: string[];
    has_demo_mode: boolean;
    real: IGameReal;
    demo: number;
    gameSlug: string;
}
export interface IGameItemFilter {
    uniq_seo_title: boolean;
    lines: null;
    ways: number;
    volatility_rating: string;
    hit_rate: string;
    payout: string;
    categories: string[];
    identifier: string;
    seo_title: string;
    devices: screenTypes[];
    unfinished_games_for: [];
    currencies: {
        [key: string]: IGameReal;
    };
    title: string;
    provider: string;
}
export interface IParamsUrlGame {
    name: string;
    producer: string;
}
export declare function findGameBySeoTittleAndProducer(gamesCollection: IGame[], { producer, seoTitle }: IFindGameParams): IGame | undefined;
export declare function defaultCollection(): ICollectionItem;
export declare function isProviderAllowed(providerId: string, disabledMap: Record<string, GameDisableGeoStatus | string[]> | undefined, country?: string): boolean;
export declare function isGameAllowed(identifier: string, enabledMap: IEnabledGames | undefined, country?: string): boolean;
export declare function filterProviders(data: IGamesProvider[], disabledGamesProviders: IDisabledGamesProvider): IGamesProvider[];
export declare function filterGames<T extends IGame | IGameItem>(data: T[], disabledGamesProviders: IDisabledGamesProvider, enabledGamesConfig: IEnabledGames): T[];
export declare function matchGamesAlias(query: string, config?: IGamesAliasesConfig): string[];
export declare function isLoaded(collection: ICollectionItem, page: number): number | boolean;
export declare function processGame(game: any, gameKey: any): IGameItem;
export declare function processGameForNewAPI(game: IGameItemFilter): IGameItem;
export declare function hasGameDemo(game: IGame): boolean;
export declare function paramsUrlGamePage(game: IGame): IParamsUrlGame;
export declare const getGameTemplates: (countSkeleton?: number) => IGameItem[];
export {};
