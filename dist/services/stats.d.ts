export declare function loadWinners(reload?: boolean): Promise<{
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
}[] | undefined>;
