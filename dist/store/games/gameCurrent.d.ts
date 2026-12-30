import type { IGame } from "../../models/game";
export declare const useGameCurrent: import("pinia").StoreDefinition<"gameCurrent", Pick<{
    currentGame: import("vue").Ref<IGame | null | undefined, IGame | null | undefined>;
    setToCurrentGame: (gameData: IGame) => IGame;
    clearCurrentGame: () => void;
}, "currentGame">, Pick<{
    currentGame: import("vue").Ref<IGame | null | undefined, IGame | null | undefined>;
    setToCurrentGame: (gameData: IGame) => IGame;
    clearCurrentGame: () => void;
}, never>, Pick<{
    currentGame: import("vue").Ref<IGame | null | undefined, IGame | null | undefined>;
    setToCurrentGame: (gameData: IGame) => IGame;
    clearCurrentGame: () => void;
}, "setToCurrentGame" | "clearCurrentGame">>;
