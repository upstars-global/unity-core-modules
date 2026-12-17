import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { setUnityConfig } from "../../src/core/registry";
import { getDefaultLocaleByHostname } from "../../src/helpers/getDefaultLocaleByHostname";
import { createTestUnityConfig } from "../mocks/unityConfig";

describe("getDefaultLocaleByHostname", () => {
    beforeEach(() => {
        const config = createTestUnityConfig();

        setUnityConfig({
            ...config,
            locales: {
                ...config.locales,
                countryByHost: { "example.de": "DE" },
                defaultLocaleByCountry: { DE: "de", default: "en" },
            },
        });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("returns the locale configured for the hostname country", () => {
        vi.stubGlobal("window", { location: { hostname: "example.de" } });

        expect(getDefaultLocaleByHostname()).toBe("de");
    });

    it("falls back to the default locale for an unknown hostname", () => {
        vi.stubGlobal("window", { location: { hostname: "unknown.example" } });

        expect(getDefaultLocaleByHostname()).toBe("en");
    });
});
