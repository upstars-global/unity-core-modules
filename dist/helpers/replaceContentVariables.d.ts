import type { Currencies } from "../models/enums/currencies";
export declare function useContentParser(): {
    replaceContentVariables: (content: string, variables: Record<string, Record<Currencies, string>>) => string;
    formatText: (text: string, variables: Record<string, Record<Currencies, string>>) => string;
};
