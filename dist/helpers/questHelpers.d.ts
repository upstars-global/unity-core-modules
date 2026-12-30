export declare function isQuest(frontId: any): boolean;
export declare function questSlugById(frontendId?: string): string;
export declare function questSizeById(frontendId?: string): string;
export declare function getCurrentLevelData(questSize: any, defaultCurrency: any, userBets: any): never[] | [string, unknown];
export declare function findNextLevelData(questSize: any, currentLevelData: any, defaultCurrency: any, userBetsInTargetQuest: any): never[] | [string, unknown];
