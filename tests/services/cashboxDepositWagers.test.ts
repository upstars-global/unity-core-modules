import { createPinia, setActivePinia } from "pinia";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { Currencies } from "../../src/models/enums/currencies";
import type { IDepositWager } from "../../src/services/api/DTO/cashbox";
import { loadDepositWagersReq } from "../../src/services/api/requests/player";
import { useCashBoxService } from "../../src/services/cashbox";
import { useCashboxStore } from "../../src/store/cashboxStore";
import { useCommon } from "../../src/store/common";

vi.mock("@config/cashbox", () => ({
    srcPaymentImage: vi.fn((item) => item),
    GROUP_HIDE_SOFORT: 0,
    PAYMENT_HIDE_SOFORT: "",
}));
vi.mock("../../src/controllers/Logger", () => ({ log: { error: vi.fn() } }));
vi.mock("../../src/services/api/requests/player", () => ({
    loadDepositWagersReq: vi.fn(),
}));

const wager: IDepositWager = {
    currency: Currencies.EUR,
    amount_wager_requirements_cents_decimal: "5000.0",
    amount_wager_cents_decimal: "4910.0",
    amount_locked_cents_decimal: "490.0",
    wager_multiplier: "1.0",
    payment_id: 595,
    deposit: "5000.0",
    payment_finished_at: "2026-11-25T20:08:07.228364Z",
};

describe("loadDepositWagers", () => {
    beforeEach(() => {
        setActivePinia(createPinia());
        vi.mocked(loadDepositWagersReq).mockReset();
        useCommon().currencies = [ { code: Currencies.EUR, subunits_to_unit: 100, fiat: true } ] as never;
    });

    it("saves deposit wagers with normalised amounts to the store", async () => {
        vi.mocked(loadDepositWagersReq).mockResolvedValue([ wager ]);

        await useCashBoxService().loadDepositWagers();

        expect(useCashboxStore().depositWagers).toEqual([ {
            ...wager,
            amountWagerRequirementsNormalise: "50 EUR",
            amountWagerNormalise: "49.1 EUR",
            amountLockedNormalise: "4.9 EUR",
            depositNormalise: "50 EUR",
        } ]);
    });

    it("keeps the store untouched when the request fails", async () => {
        vi.mocked(loadDepositWagersReq).mockRejectedValue(new Error("fail"));

        await expect(useCashBoxService().loadDepositWagers()).resolves.toBeUndefined();

        expect(useCashboxStore().depositWagers).toEqual([]);
    });
});
