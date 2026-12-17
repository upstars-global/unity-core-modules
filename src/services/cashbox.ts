import {
    srcPaymentImage,
// @ts-expect-error -- TS2307: Cannot find module '@config/cashbox' or its corresponding type declarations.
} from "@config/cashbox";
import { storeToRefs } from "pinia";

import { log } from "../controllers/Logger";
import { currencyView } from "../helpers/currencyHelper";
import { Currencies } from "../models/enums/currencies";
import { EventBus } from "../plugins/EventBus";
import { useUserBalanceService } from "../services/userBalance";
import { useCashboxStore } from "../store/cashboxStore";
import { useCommon } from "../store/common";
import { useUserInfo } from "../store/user/userInfo";
import { ActionsTransaction, type IDepositWager, type IDepositWagerNormalised } from "./api/DTO/cashbox";
import { loadCashboxPresetsReq, loadManageWithdrawConfigReq } from "./api/requests/configs";
import { cancelWithdrawRequestByID, loadDepositWagersReq, loadPlayerPayments } from "./api/requests/player";
import { usePaymentsAPI } from "./paymentsAPI";

export function useCashBoxService() {
    const {
        paymentHistory,
        historyDeposits,
        historyPayouts,
        paymentSystems,
        payoutSystems,
        hasMorePages,
    } = storeToRefs(useCashboxStore());
    const { isExistPaymentsAPI, getPaymentMethods, resetCache } = usePaymentsAPI();

    async function loadPlayerPaymentsHistory(
        payload: { type?: string; page?: number; pageSize?: number } = {},
    ): Promise<{ hasMore: boolean }> {
        const { type = "", page = 1, pageSize = 20 } = payload;
        const { items, pagination } = await loadPlayerPayments({ type, page, pageSize });
        const isFirstPage = page === 1;

        if (type === ActionsTransaction.DEPOSIT) {
            historyDeposits.value = isFirstPage ? items : [ ...historyDeposits.value, ...items ];
        } else if (type === ActionsTransaction.CASHOUT) {
            historyPayouts.value = isFirstPage ? items : [ ...historyPayouts.value, ...items ];
        } else {
            paymentHistory.value = isFirstPage ? items : [ ...paymentHistory.value, ...items ];
            historyDeposits.value = paymentHistory.value.filter((item) => item.action === ActionsTransaction.DEPOSIT);
            historyPayouts.value = paymentHistory.value.filter((item) => item.action === ActionsTransaction.CASHOUT);
        }

        const hasMore = pagination.page * pagination.per_page < pagination.total_count;
        hasMorePages.value[type] = hasMore;
        return { hasMore };
    }

    async function removeWithdrawRequestById(id: number): Promise<void> {
        const { loadUserBalance } = useUserBalanceService();

        await cancelWithdrawRequestByID(id);
        loadPlayerPaymentsHistory();
        loadUserBalance();
    }

    async function getPaymentsApiMethods(currencyCode: Currencies, counter = 0) {
        const PAYMENTS_ACTIONS = [ ActionsTransaction.DEPOSIT, ActionsTransaction.CASHOUT ];

        const [ depositMethods, cashoutMethods ] = await Promise.all(
            PAYMENTS_ACTIONS.map((paymentAction) => {
                return getPaymentMethods(currencyCode, paymentAction);
            }),
        );

        if ((!depositMethods.length || !cashoutMethods.length) && counter < 3) {
            return getPaymentsApiMethods(currencyCode, counter + 1);
        }

        return [ depositMethods, cashoutMethods ];
    }

    async function loadPaymentMethods({ reload } = { reload: false }): Promise<void> {
        if (!isExistPaymentsAPI()) {
            return;
        }
        const { getUserInfo: userInfo } = storeToRefs(useUserInfo());
        const { getDefaultCurrency } = storeToRefs(useCommon());
        const currencyCode = userInfo.value.currency || getDefaultCurrency.value;
        try {
            if (reload) {
                await resetCache();
            }

            const [ depositMethods, cashoutMethods ] = await getPaymentsApiMethods(currencyCode);

            paymentSystems.value = depositMethods.map(srcPaymentImage);
            payoutSystems.value = cashoutMethods.map(srcPaymentImage);

            EventBus.$emit("payment.methods.loaded");
        } catch (err) {
            log.error("LOAD_PAYMENT_METHODS_ERROR", err);
        }
    }

    async function loadCashboxPresets() {
        try {
            const cashboxStore = useCashboxStore();
            const data = await loadCashboxPresetsReq();

            // @ts-expect-error -- TS2345: Argument of type 'ICashboxPresets[] | undefined' is not assignable to parameter of type 'ICashboxPresets'.
            cashboxStore.setCashboxPresets(data);
        } catch (err) {
            log.error("LOAD_CASHBOX_PRESETS_ERROR", err);
        }
    }

    async function loadManageWithdrawConfig() {
        try {
            const cashboxStore = useCashboxStore();
            const data = await loadManageWithdrawConfigReq();

            // @ts-expect-error -- TS2345: Argument of type 'IManageWithdrawConfig | undefined' is not assignable to parameter of type 'IManageWithdrawConfig'.
            cashboxStore.setManageWithdraw(data);
        } catch (err) {
            log.error("LOAD_MANAGE_WITHDRAW_CONFIG_ERROR", err);
        }
    }

    async function loadDepositWagers() {
        try {
            const { getSubunitsToUnitsByCode } = useUserInfo();
            const data = await loadDepositWagersReq();
            const normalise = (value: string, { currency }: IDepositWager) => currencyView(
                value,
                currency,
                null,
                getSubunitsToUnitsByCode(currency),
            ) as string;
            const normalisedData: IDepositWagerNormalised[] = data.map((item) => ({
                ...item,
                amountWagerRequirementsNormalise: normalise(item.amount_wager_requirements_cents_decimal, item),
                amountWagerNormalise: normalise(item.amount_wager_cents_decimal, item),
                amountLockedNormalise: normalise(item.amount_locked_cents_decimal, item),
                depositNormalise: normalise(item.deposit, item),
            }));

            useCashboxStore().setDepositWagers(normalisedData);
        } catch (err) {
            log.error("LOAD_DEPOSIT_WAGERS_ERROR", err);
        }
    }

    return {
        loadPlayerPaymentsHistory,
        removeWithdrawRequestById,
        getPaymentsApiMethods,
        loadPaymentMethods,
        loadCashboxPresets,
        loadManageWithdrawConfig,
        loadDepositWagers,
    };
}
