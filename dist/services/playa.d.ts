import { type IGameItem } from "../helpers/gameHelpers";
export interface IPlayaGamesPage {
    games: IGameItem[];
    nextPage: number | null;
}
export declare function loadPlayaPage(page: number, limit: number): Promise<IPlayaGamesPage | undefined>;
export declare function loadPlayaFallbackPage(slug: string, page: number, limit: number): Promise<IPlayaGamesPage | undefined>;
