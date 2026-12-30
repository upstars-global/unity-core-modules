import { IWinner } from "../models/winners";
export declare const useWinners: import("pinia").StoreDefinition<"winners", Pick<{
    winnersList: import("vue").Ref<{
        currency: import("..").CURRENCY;
        game: {
            has_demo_mode: boolean;
            image: string;
            link: string;
            slug: string;
            title: string;
        };
        id: string;
        sum: number;
        user_id: string;
        username: string;
    }[], IWinner[] | {
        currency: import("..").CURRENCY;
        game: {
            has_demo_mode: boolean;
            image: string;
            link: string;
            slug: string;
            title: string;
        };
        id: string;
        sum: number;
        user_id: string;
        username: string;
    }[]>;
    setWinnersList: (data: IWinner[]) => void;
}, "winnersList">, Pick<{
    winnersList: import("vue").Ref<{
        currency: import("..").CURRENCY;
        game: {
            has_demo_mode: boolean;
            image: string;
            link: string;
            slug: string;
            title: string;
        };
        id: string;
        sum: number;
        user_id: string;
        username: string;
    }[], IWinner[] | {
        currency: import("..").CURRENCY;
        game: {
            has_demo_mode: boolean;
            image: string;
            link: string;
            slug: string;
            title: string;
        };
        id: string;
        sum: number;
        user_id: string;
        username: string;
    }[]>;
    setWinnersList: (data: IWinner[]) => void;
}, never>, Pick<{
    winnersList: import("vue").Ref<{
        currency: import("..").CURRENCY;
        game: {
            has_demo_mode: boolean;
            image: string;
            link: string;
            slug: string;
            title: string;
        };
        id: string;
        sum: number;
        user_id: string;
        username: string;
    }[], IWinner[] | {
        currency: import("..").CURRENCY;
        game: {
            has_demo_mode: boolean;
            image: string;
            link: string;
            slug: string;
            title: string;
        };
        id: string;
        sum: number;
        user_id: string;
        username: string;
    }[]>;
    setWinnersList: (data: IWinner[]) => void;
}, "setWinnersList">>;
