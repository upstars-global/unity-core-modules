import { createPinia, setActivePinia } from "pinia";
import { describe, expect, it, vi } from "vitest";

import type { IUserLimit } from "../../src/services/api/DTO/userLimits";
import { closeUserSessionById, loadUserActiveSessions, loadUserLimits } from "../../src/services/user";
import { useUserLimits } from "../../src/store/user/userLimits";
import { useUserSecurity } from "../../src/store/user/userSecurity";

vi.mock("../../src/services/api/requests/player", () => ({
    loadUserActiveSessionsReq: vi.fn(async () => [ { id: 1 }, { id: 2 } ]),
    closeUserSessionByIdReq: vi.fn(async () => undefined),
}));

vi.mock("../../src/services/api/requests/userLimits", () => ({
    loadUserLimitsReq: vi.fn(async () => [ { id: 7, type: "deposit" } ]),
}));

vi.mock("../../src/controllers/Logger", () => ({
    log: { error: vi.fn() },
}));

describe("services/user stores imported on demand", () => {
    it("fills the store of the pinia that was active when the call started", async () => {
        const requestPinia = createPinia();
        const otherPinia = createPinia();
        setActivePinia(requestPinia);

        const pending = loadUserLimits();
        // another SSR request becomes active while the store module is loading
        setActivePinia(otherPinia);
        await pending;

        expect(useUserLimits(requestPinia).limits).toEqual([ { id: 7, type: "deposit" } as IUserLimit ]);
        expect(useUserLimits(otherPinia).limits).toEqual([]);
    });

    it("loads active sessions and removes a closed one", async () => {
        await loadUserActiveSessions();
        await closeUserSessionById(1);

        expect(useUserSecurity().userActiveSessions).toEqual([ { id: 2 } ]);
    });
});
