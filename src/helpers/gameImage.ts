import { getUnityConfig } from "../core/registry";

export function getGameImagePath(item: string): string {
    return `${getUnityConfig("games").cdnImageBasePath}${item}.png`;
}

export function getGameCategoryImagePath(categorySlug: string): string | null {
    if (!categorySlug) {
        return null;
    }

    return `${getUnityConfig("games").cdnImageBasePath}logo-categories/${categorySlug}.svg`;
}
