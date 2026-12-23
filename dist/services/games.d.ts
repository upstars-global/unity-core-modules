import { UnwrapRef } from "vue";
import { ICollectionItem, IGame, IGamesProvider } from "../models/game";
export declare function getMenuCategoriesBySlug(slug: string): string[];
export declare function loadCategoriesFileConfig(): Promise<Record<string, string[]> | undefined>;
export declare function loadEnableGamesConfig(): Promise<void>;
/**
 * @param currency - When provided, only this currency is stored (reduces context size ~10x).
 *                   Use for SSR/static gen; omit for client to get full data (all currencies).
 */
export declare function loadGamesJackpots(currency?: string): Promise<void>;
export declare function loadLastGames(): Promise<void>;
export declare function loadGamesCategories(): Promise<void>;
export declare function loadData({ slug, page }: {
    slug: string;
    page?: number;
}): Promise<UnwrapRef<ICollectionItem>>;
export declare function initCollection(data: IGamesProvider[]): void;
export declare function loadGamesProviders(): Promise<IGamesProvider[]>;
export declare function loadFavoriteGames(): Promise<void>;
export declare function addGameToFavorites(idGame: number): Promise<void>;
export declare function deleteGameFromFavorites(idGame: number): Promise<void>;
export declare function loadGameBySeoTitle(seoTitle: string, producer: string, restrict?: boolean): Promise<IGame>;
export declare function loadGameBySlug(slug: string): Promise<IGame | undefined>;
export declare function loadGamesCategory(slug: string, page?: number): Promise<ICollectionItem | undefined>;
export declare function getRandomGame(category?: string): Promise<IGame | undefined>;
export declare function loadGameLaunchUrl(gamePath: string): Promise<string>;
