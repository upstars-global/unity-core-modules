
export interface IStagByReferName {
    pages: {
        [referrer: string]: {
            [path: string]: string;
        }
    } | null;
    countries: {
        [country: string]: {
            [referrer: string]: string;
        };
    };
}
export type ISurveyConfig = {
    survey_id: string;
    survey_collector_id: string;
    is_enable_widget: boolean;
};

export type IBettingConfig = Record<string, unknown>;

export interface IGamesAlias {
    keys: string[];
    games: string[];
}

export interface IGamesAliasesConfig {
    enabled?: boolean;
    aliases: IGamesAlias[];
}

export interface IGameSearchMetaTagsConfig extends Record<string, string[] | boolean> {
    enableConfig: boolean;
    noReg: string[];
    reg: string[];
}

export interface IReferralProgramConfig {
    bonusAmount?: Record<string, number>;
    minDeposit?: Record<string, number>;
}
