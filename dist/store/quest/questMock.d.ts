export declare const questMock: {
    id: number;
    title: string;
    user_confirmation_required: boolean;
    frontend_identifier: string;
    strategy: string;
    game_category_identity: string;
    start_at: string;
    end_at: string;
    finished_at: null;
    currency: string;
    group_tournament: boolean;
    games_taken_limit: null;
    group_ids: number[];
    currencies: string[];
    in_progress: boolean;
    money_budget: string;
    money_budget_cents: number;
    prizes: {
        id: number;
        stuff: string;
        wager_multiplier: number;
        freespins_count: number;
        nickname: null;
        award_place: number;
        money_budget_percent: {
            source: string;
            parsedValue: number;
        };
        persistent_comp_points: {
            source: string;
            parsedValue: number;
        };
        chargeable_comp_points: {
            source: string;
            parsedValue: number;
        };
        persistent_comp_points_percent: {
            source: string;
            parsedValue: number;
        };
        chargeable_comp_points_percent: {
            source: string;
            parsedValue: number;
        };
        money_award: string;
        money_award_cents: number;
    }[];
    top_players: {
        tournament_id: number;
        user_confirmed: null;
        rate: {
            source: string;
            parsedValue: number;
        };
        bets: string;
        bet_cents: number;
        wins: string;
        win_cents: number;
        points: number;
        nickname: string;
        award_place: number;
        award_place_in_team: null;
        games_taken: number;
        tournament_team_id: null;
    }[];
    chargeable_comp_points_budget: {
        source: string;
        parsedValue: number;
    };
    persistent_comp_points_budget: {
        source: string;
        parsedValue: number;
    };
    chargeable_comp_points_prize_pool: {
        source: string;
        parsedValue: number;
    };
    persistent_comp_points_prize_pool: {
        source: string;
        parsedValue: number;
    };
    money_prize_pool_cents: number;
    money_prize_pool: string;
    winner_team_id: null;
}[];
