import {
    GROUP_HIDE_SOFORT,
    PAYMENT_HIDE_SOFORT,
// @ts-expect-error -- TS2307: Cannot find module '@config/cashbox' or its corresponding type declarations.
} from "@config/cashbox";
import { defineStore } from "pinia";
import { computed, ref } from "vue";

import type { IPaymentsMethod } from "../models/PaymentsLib";
import type { UserGroup } from "../models/user";
import type { IDepositWagerNormalised, IPlayerPayment } from "../services/api/DTO/cashbox";
import { type ICashboxPresets, IManageWithdrawConfig } from "../services/api/DTO/cashbox";
import { TypeSystemPayment } from "../services/api/DTO/cashbox";
import { useUserStatuses } from "./user/userStatuses";

function filterPaymentsByGroup(
    paymentArray: IPaymentsMethod[],
    userGroups: UserGroup[],
    targetPaymentHide: string,
    targetUserHide: number,
): IPaymentsMethod[] {
    if (!userGroups || !targetPaymentHide || !targetUserHide) {
        return paymentArray;
    }
    const hideSofortForUser = userGroups.includes(targetUserHide);
    return paymentArray.filter((paymentItem) => {
        return !(paymentItem.brand === targetPaymentHide && hideSofortForUser);
    });
}

export const useCashboxStore = defineStore("cashboxStore", () => {
    const userStatuses = useUserStatuses();

    const paymentHistory = ref<IPlayerPayment[]>([]);
    const historyDeposits = ref<IPlayerPayment[]>([]);
    const historyPayouts = ref<IPlayerPayment[]>([]);
    const paymentSystems = ref<IPaymentsMethod[]>([]);
    const payoutSystems = ref<IPaymentsMethod[]>([]);
    const cashboxPresets = ref<ICashboxPresets>();
    const manageWithdraw = ref<IManageWithdrawConfig>();
    const depositWagers = ref<IDepositWagerNormalised[]>([]);

    const hasMorePages = ref<Record<string, boolean>>({
        "": true,
        "deposit": true,
        "cashout": true,
    });

    function resetHistory() {
        paymentHistory.value = [];
        historyDeposits.value = [];
        historyPayouts.value = [];
        hasMorePages.value = {
            "": true,
            "deposit": true,
            "cashout": true,
        };
    }

    function setCashboxPresets(value: ICashboxPresets) {
        cashboxPresets.value = value;
    }

    function setManageWithdraw(value: IManageWithdrawConfig) {
        manageWithdraw.value = value;
    }

    function setDepositWagers(value: IDepositWagerNormalised[]) {
        depositWagers.value = value;
    }

    const getWithdrawRequests = computed<IPlayerPayment[]>(() => {
        return historyPayouts.value.filter((item) => {
            return item.recallable;
        });
    });

    const getPaymentSystems = computed<IPaymentsMethod[]>(() => {
        return filterPaymentsByGroup(
            paymentSystems.value,
            userStatuses.getUserGroups,
            PAYMENT_HIDE_SOFORT,
            GROUP_HIDE_SOFORT,
        );
    });

    const getPayoutSystems = computed<IPaymentsMethod[]>(() => {
        return filterPaymentsByGroup(
            payoutSystems.value,
            userStatuses.getUserGroups,
            PAYMENT_HIDE_SOFORT,
            GROUP_HIDE_SOFORT,
        );
    });

    function getSavedMethodsByType(type: TypeSystemPayment): IPaymentsMethod[] {
        const payCollectionsByType = type === TypeSystemPayment.TYPE_SYSTEM_PAYOUT ?
            getPayoutSystems :
            getPaymentSystems;

        return payCollectionsByType.value.filter(({ savedProfiles }) => savedProfiles.length);
    }


    return {
        getWithdrawRequests,


        paymentHistory,
        historyDeposits,
        historyPayouts,
        manageWithdraw,
        depositWagers,


        paymentSystems,
        payoutSystems,
        hasMorePages,
        cashboxPresets,
        getPaymentSystems,
        getPayoutSystems,
        getSavedMethodsByType,

        resetHistory,
        setCashboxPresets,
        setManageWithdraw,
        setDepositWagers,
    };
});
