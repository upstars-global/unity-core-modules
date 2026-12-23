import type { IModalOptions } from "../models/modalOptions";
export declare const useUIStore: import("pinia").StoreDefinition<"UI", Pick<{
    isNotifySidebarOpen: import("vue").Ref<boolean, boolean>;
    colorTheme: import("vue").Ref<string, string>;
    modals: import("vue").Ref<{
        new?: boolean | undefined;
        disableBackdropClosing?: boolean | undefined;
        mobileFriendly?: boolean | undefined;
        blockCloseOverlay?: boolean | undefined;
        fullScreenMobile?: boolean | undefined;
        minHeight?: boolean | undefined;
        showFirst?: boolean | undefined;
        alwaysBottom?: boolean | undefined;
        name: string;
        component: unknown;
        props?: Record<string, unknown> | undefined;
        callback?: (() => void) | undefined;
    }[], IModalOptions[] | {
        new?: boolean | undefined;
        disableBackdropClosing?: boolean | undefined;
        mobileFriendly?: boolean | undefined;
        blockCloseOverlay?: boolean | undefined;
        fullScreenMobile?: boolean | undefined;
        minHeight?: boolean | undefined;
        showFirst?: boolean | undefined;
        alwaysBottom?: boolean | undefined;
        name: string;
        component: unknown;
        props?: Record<string, unknown> | undefined;
        callback?: (() => void) | undefined;
    }[]>;
    showModal: import("vue").Ref<boolean, boolean>;
    isThemeDark: import("vue").Ref<boolean, boolean>;
    setShowModal: (options: IModalOptions) => void;
    closeModal: ({ name, immediate, ...args }: {
        name: string;
        immediate?: boolean;
        [key: string]: unknown;
    }) => void;
    setNotifySidebarOpen: (value: boolean) => void;
}, "isNotifySidebarOpen" | "colorTheme" | "modals" | "showModal" | "isThemeDark">, Pick<{
    isNotifySidebarOpen: import("vue").Ref<boolean, boolean>;
    colorTheme: import("vue").Ref<string, string>;
    modals: import("vue").Ref<{
        new?: boolean | undefined;
        disableBackdropClosing?: boolean | undefined;
        mobileFriendly?: boolean | undefined;
        blockCloseOverlay?: boolean | undefined;
        fullScreenMobile?: boolean | undefined;
        minHeight?: boolean | undefined;
        showFirst?: boolean | undefined;
        alwaysBottom?: boolean | undefined;
        name: string;
        component: unknown;
        props?: Record<string, unknown> | undefined;
        callback?: (() => void) | undefined;
    }[], IModalOptions[] | {
        new?: boolean | undefined;
        disableBackdropClosing?: boolean | undefined;
        mobileFriendly?: boolean | undefined;
        blockCloseOverlay?: boolean | undefined;
        fullScreenMobile?: boolean | undefined;
        minHeight?: boolean | undefined;
        showFirst?: boolean | undefined;
        alwaysBottom?: boolean | undefined;
        name: string;
        component: unknown;
        props?: Record<string, unknown> | undefined;
        callback?: (() => void) | undefined;
    }[]>;
    showModal: import("vue").Ref<boolean, boolean>;
    isThemeDark: import("vue").Ref<boolean, boolean>;
    setShowModal: (options: IModalOptions) => void;
    closeModal: ({ name, immediate, ...args }: {
        name: string;
        immediate?: boolean;
        [key: string]: unknown;
    }) => void;
    setNotifySidebarOpen: (value: boolean) => void;
}, never>, Pick<{
    isNotifySidebarOpen: import("vue").Ref<boolean, boolean>;
    colorTheme: import("vue").Ref<string, string>;
    modals: import("vue").Ref<{
        new?: boolean | undefined;
        disableBackdropClosing?: boolean | undefined;
        mobileFriendly?: boolean | undefined;
        blockCloseOverlay?: boolean | undefined;
        fullScreenMobile?: boolean | undefined;
        minHeight?: boolean | undefined;
        showFirst?: boolean | undefined;
        alwaysBottom?: boolean | undefined;
        name: string;
        component: unknown;
        props?: Record<string, unknown> | undefined;
        callback?: (() => void) | undefined;
    }[], IModalOptions[] | {
        new?: boolean | undefined;
        disableBackdropClosing?: boolean | undefined;
        mobileFriendly?: boolean | undefined;
        blockCloseOverlay?: boolean | undefined;
        fullScreenMobile?: boolean | undefined;
        minHeight?: boolean | undefined;
        showFirst?: boolean | undefined;
        alwaysBottom?: boolean | undefined;
        name: string;
        component: unknown;
        props?: Record<string, unknown> | undefined;
        callback?: (() => void) | undefined;
    }[]>;
    showModal: import("vue").Ref<boolean, boolean>;
    isThemeDark: import("vue").Ref<boolean, boolean>;
    setShowModal: (options: IModalOptions) => void;
    closeModal: ({ name, immediate, ...args }: {
        name: string;
        immediate?: boolean;
        [key: string]: unknown;
    }) => void;
    setNotifySidebarOpen: (value: boolean) => void;
}, "setShowModal" | "closeModal" | "setNotifySidebarOpen">>;
