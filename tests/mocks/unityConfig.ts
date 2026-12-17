import type { UnityConfig } from "../../src/core/types";

type UnityConfigOverrides = Partial<Omit<UnityConfig, "featureFlags">> & {
    featureFlags?: UnityConfig["featureFlags"];
};

export function createTestUnityConfig(overrides: UnityConfigOverrides = {}): UnityConfig {
    return {
        disabledCurrencies: [],
        referralStag: undefined,
        ...overrides,
        featureFlags: {
            enableConpoints: true,
            enableAllProviders: true,
            enableMysticJackpots: false,
            ...overrides.featureFlags,
        },
    };
}
