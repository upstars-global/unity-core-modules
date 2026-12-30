import type { ICollectionItem, IGame } from "../../models/game";
import type { ICollectionRecord } from "../../services/api/DTO/gamesDTO";
export declare const useGamesCategory: import("pinia").StoreDefinition<"gamesCategory", Pick<{
    collections: import("vue").Ref<ICollectionRecord, ICollectionRecord>;
    categoryGeo: (slug: string) => string;
    getCollection: (slug?: string, page?: number, startPage?: number) => IGame[];
    getCollectionFullData: (slug?: string) => ICollectionItem | undefined;
    getCollectionPagination: (slug?: string) => ICollectionItem["pagination"] | undefined;
    isLoaded: (slug: string, page: number) => boolean;
    initCollection: (data: {
        slug: string;
    }[]) => void;
    setData: (data: ICollectionItem, slug: string) => void;
}, "collections">, Pick<{
    collections: import("vue").Ref<ICollectionRecord, ICollectionRecord>;
    categoryGeo: (slug: string) => string;
    getCollection: (slug?: string, page?: number, startPage?: number) => IGame[];
    getCollectionFullData: (slug?: string) => ICollectionItem | undefined;
    getCollectionPagination: (slug?: string) => ICollectionItem["pagination"] | undefined;
    isLoaded: (slug: string, page: number) => boolean;
    initCollection: (data: {
        slug: string;
    }[]) => void;
    setData: (data: ICollectionItem, slug: string) => void;
}, never>, Pick<{
    collections: import("vue").Ref<ICollectionRecord, ICollectionRecord>;
    categoryGeo: (slug: string) => string;
    getCollection: (slug?: string, page?: number, startPage?: number) => IGame[];
    getCollectionFullData: (slug?: string) => ICollectionItem | undefined;
    getCollectionPagination: (slug?: string) => ICollectionItem["pagination"] | undefined;
    isLoaded: (slug: string, page: number) => boolean;
    initCollection: (data: {
        slug: string;
    }[]) => void;
    setData: (data: ICollectionItem, slug: string) => void;
}, "getCollection" | "setData" | "categoryGeo" | "getCollectionFullData" | "getCollectionPagination" | "isLoaded" | "initCollection">>;
