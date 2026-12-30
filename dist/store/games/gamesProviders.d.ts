import type { ICollectionItem, ICollections, IDisabledGamesProvider, IGamesProvider, IGamesProviderCollection } from "../../models/game";
export declare const useGamesProviders: import("pinia").StoreDefinition<"gamesProviders", Pick<{
    gamesProviders: import("vue").Ref<{
        id: string;
        title: string;
        provider: string;
        slug: string;
        url: string;
        name: string;
    }[], IGamesProvider[] | {
        id: string;
        title: string;
        provider: string;
        slug: string;
        url: string;
        name: string;
    }[]>;
    disabledGamesProviders: import("vue").Ref<IDisabledGamesProvider, IDisabledGamesProvider>;
    collections: import("vue").Ref<ICollections, ICollections>;
    setCollections: (data: ICollections) => void;
    getCollection: (slug: string, page?: number, startPage?: number) => import("../..").IGame[];
    getGameCategoryOrProviderByUrl: (searchUrl: string) => IGamesProvider;
    getProviderBySlug: (slug: string) => IGamesProvider | undefined;
    setAllProviders: (providers: IGamesProvider[]) => void;
    setData: (data: ICollectionItem, slug: string) => void;
    gamesProvidersCollectionData: import("vue").Ref<IGamesProviderCollection, IGamesProviderCollection>;
    setDisabledGamesProviders: (data: IDisabledGamesProvider) => void;
}, "disabledGamesProviders" | "gamesProviders" | "collections" | "gamesProvidersCollectionData">, Pick<{
    gamesProviders: import("vue").Ref<{
        id: string;
        title: string;
        provider: string;
        slug: string;
        url: string;
        name: string;
    }[], IGamesProvider[] | {
        id: string;
        title: string;
        provider: string;
        slug: string;
        url: string;
        name: string;
    }[]>;
    disabledGamesProviders: import("vue").Ref<IDisabledGamesProvider, IDisabledGamesProvider>;
    collections: import("vue").Ref<ICollections, ICollections>;
    setCollections: (data: ICollections) => void;
    getCollection: (slug: string, page?: number, startPage?: number) => import("../..").IGame[];
    getGameCategoryOrProviderByUrl: (searchUrl: string) => IGamesProvider;
    getProviderBySlug: (slug: string) => IGamesProvider | undefined;
    setAllProviders: (providers: IGamesProvider[]) => void;
    setData: (data: ICollectionItem, slug: string) => void;
    gamesProvidersCollectionData: import("vue").Ref<IGamesProviderCollection, IGamesProviderCollection>;
    setDisabledGamesProviders: (data: IDisabledGamesProvider) => void;
}, never>, Pick<{
    gamesProviders: import("vue").Ref<{
        id: string;
        title: string;
        provider: string;
        slug: string;
        url: string;
        name: string;
    }[], IGamesProvider[] | {
        id: string;
        title: string;
        provider: string;
        slug: string;
        url: string;
        name: string;
    }[]>;
    disabledGamesProviders: import("vue").Ref<IDisabledGamesProvider, IDisabledGamesProvider>;
    collections: import("vue").Ref<ICollections, ICollections>;
    setCollections: (data: ICollections) => void;
    getCollection: (slug: string, page?: number, startPage?: number) => import("../..").IGame[];
    getGameCategoryOrProviderByUrl: (searchUrl: string) => IGamesProvider;
    getProviderBySlug: (slug: string) => IGamesProvider | undefined;
    setAllProviders: (providers: IGamesProvider[]) => void;
    setData: (data: ICollectionItem, slug: string) => void;
    gamesProvidersCollectionData: import("vue").Ref<IGamesProviderCollection, IGamesProviderCollection>;
    setDisabledGamesProviders: (data: IDisabledGamesProvider) => void;
}, "setDisabledGamesProviders" | "setCollections" | "getCollection" | "getGameCategoryOrProviderByUrl" | "getProviderBySlug" | "setAllProviders" | "setData">>;
