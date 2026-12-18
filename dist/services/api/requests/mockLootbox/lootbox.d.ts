declare const _default: ({
    weight: number;
    prize: boolean;
    created_at: string;
    bonuses: {
        title: string;
        type: string;
        attributes: {
            field: string;
            value: number;
        }[];
        result_bonus: ({
            field: string;
            value: number;
        } | {
            field: string;
            value: {
                currency: string;
                amount_cents: number;
            }[];
        })[];
    }[];
    id: number;
} | {
    weight: number;
    prize: boolean;
    created_at: string;
    bonuses: {
        title: string;
        type: string;
        attributes: ({
            field: string;
            value: {
                currency: string;
                amount_cents: number;
            }[];
        } | {
            field: string;
            value: number;
        })[];
    }[];
    id: number;
})[];
export default _default;
