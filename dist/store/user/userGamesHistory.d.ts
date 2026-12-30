import type { IUserGameHistoryItem } from "../../models/user";
export declare const userGamesHistory: import("pinia").StoreDefinition<"userGamesHistory", Pick<{
    gamesHistory: import("vue").Ref<{
        bet_id: number;
        bet_status: string;
        created_at: string;
        finished_at: string | null;
        currency: string;
        provider: string;
        game: string;
        title: string;
        total_bets: number;
        total_losses: number;
        total_wins: number;
    }[], IUserGameHistoryItem[] | {
        bet_id: number;
        bet_status: string;
        created_at: string;
        finished_at: string | null;
        currency: string;
        provider: string;
        game: string;
        title: string;
        total_bets: number;
        total_losses: number;
        total_wins: number;
    }[]>;
    setGamesHistory: (history: IUserGameHistoryItem[]) => void;
}, "gamesHistory">, Pick<{
    gamesHistory: import("vue").Ref<{
        bet_id: number;
        bet_status: string;
        created_at: string;
        finished_at: string | null;
        currency: string;
        provider: string;
        game: string;
        title: string;
        total_bets: number;
        total_losses: number;
        total_wins: number;
    }[], IUserGameHistoryItem[] | {
        bet_id: number;
        bet_status: string;
        created_at: string;
        finished_at: string | null;
        currency: string;
        provider: string;
        game: string;
        title: string;
        total_bets: number;
        total_losses: number;
        total_wins: number;
    }[]>;
    setGamesHistory: (history: IUserGameHistoryItem[]) => void;
}, never>, Pick<{
    gamesHistory: import("vue").Ref<{
        bet_id: number;
        bet_status: string;
        created_at: string;
        finished_at: string | null;
        currency: string;
        provider: string;
        game: string;
        title: string;
        total_bets: number;
        total_losses: number;
        total_wins: number;
    }[], IUserGameHistoryItem[] | {
        bet_id: number;
        bet_status: string;
        created_at: string;
        finished_at: string | null;
        currency: string;
        provider: string;
        game: string;
        title: string;
        total_bets: number;
        total_losses: number;
        total_wins: number;
    }[]>;
    setGamesHistory: (history: IUserGameHistoryItem[]) => void;
}, "setGamesHistory">>;
