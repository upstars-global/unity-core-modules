import type { IGameItemFilter } from "../../../helpers/gameHelpers";
import type { IGame, IGamesProvider } from "../../../models/game";
import { AcceptGamesVersion, IGameCollection, IGameFilterResponse, IGameLaunchOptions, IGamesProvidersFilter, IJackpots, IPlayedGame, IRandomGameFilter, ResponseGamesByVersion } from "../DTO/gamesDTO";
export declare function loadGamesJackpotsReq(): Promise<IJackpots>;
export declare function loadLastGamesReq(): Promise<IPlayedGame[]>;
export declare function loadRandomGame(config: IRandomGameFilter): Promise<IGame>;
export declare function loadGamesCategoriesReq(): Promise<IGameCollection[]>;
export declare function loadFilteredGames(config: Record<string, unknown>): Promise<IGame[]>;
export declare function loadGamesCategoryReq(config: Record<string, unknown>): Promise<IGameFilterResponse>;
export declare function loadGamesDataByFilter<T>(config: Record<string, unknown>): Promise<T>;
export declare function loadPlayaRecommendationsReq(page: number, limit: number): Promise<{
    gameIds: string[];
    pagination: {
        page: number;
        limit: number;
        total: number;
    };
}>;
export declare function loadGamesProvidersReq(filter?: IGamesProvidersFilter): Promise<IGamesProvider[]>;
export declare function loadCategoriesFileConfigRequest(): Promise<Record<string, string[]>>;
export declare function fetchFavoriteGames<V extends AcceptGamesVersion>(version: V): Promise<ResponseGamesByVersion<V>>;
export declare function fetchAddFavoriteGamesCount(idGame: number): Promise<void>;
export declare function fetchDeleteGameFromFavorites(idGame: number): Promise<void>;
export declare function loadGameBySeoTitleReq(seoTitle: string, restrict?: boolean): Promise<Record<string, IGame>>;
export declare function loadGamesByIdsReq(gameIds: string[], device: string): Promise<Record<string, IGameItemFilter>>;
export declare function loadGameBySlugReq(slug: string): Promise<Record<string, IGame>>;
export declare function loadGameLaunchOptionsReq(gamePath: string): Promise<IGameLaunchOptions>;
