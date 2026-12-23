import { defineStore, storeToRefs } from "pinia";
import { computed, ref, toRefs } from "vue";

import { currencyView } from "../../helpers/currencyHelper";
import type { IGift } from "../../services/api/DTO/gifts";
import type { IUserAccount } from "../../services/api/DTO/playerDTO";
import { useCommon } from "../common";
import { useGiftsStore } from "../gifts";
import { useSettings } from "../settings";
import { useUserInfo } from "./userInfo";

const handleBets = "handle_bets";
const PERCENTS = 100;

export const useUserBalance = defineStore("userBalance", () => {
    const userStore = useUserInfo();
    const { getSubunitsToUnitsByCode } = useUserInfo();
    const { getUserCurrency } = storeToRefs(userStore);
    const {
        getCurrencyFiat,
        getCurrencyCrypto,
        isCryptoCurrency,
    } = toRefs(useCommon());
    const { isCryptoDomain } = storeToRefs(useSettings());

    const balance = ref<IUserAccount[]>([]);

    const userCurrency = computed<string>(() => {
        return getUserCurrency.value;
    });

    const userWallets = computed<IUserAccount[]>(() => balance.value.filter((walletItem) => {
        return walletItem.active;
    }));

    const balanceSelectedCurrency = computed<IUserAccount | undefined>(() => {
        return balance.value.find((item) => {
            return item.currency === userCurrency.value;
        });
    });

    const hasWagerStatus = computed<boolean>(() => {
        return Boolean(balanceSelectedCurrency.value?.wager_status);
    });

    const availableToCashout = computed<number>(() => {
        return balanceSelectedCurrency.value?.available_to_cashout_cents || 0;
    });

    const availableToCashoutUnits = computed<number>(() => {
        // @ts-expect-error -- TS2345: Argument of type 'string' is not assignable to parameter of type 'Currencies | undefined'.
        const subunitsToUnits = getSubunitsToUnitsByCode(userCurrency.value) || 1;

        return availableToCashout.value / subunitsToUnits;
    });

    const availableToCashoutNormalise = computed<string>(() => {
        return currencyView(
            availableToCashout.value,
            userCurrency.value,
            null,
            // @ts-expect-error -- TS2345: Argument of type 'string' is not assignable to parameter of type 'Currencies | undefined'.
            getSubunitsToUnitsByCode(userCurrency.value),
        ) as string;
    });

    const getUserCashoutBalance = computed<number>(() => {
        const wallet = balanceSelectedCurrency.value;

        if (!wallet) {
            return 0;
        }

        if (hasWagerStatus.value) {
            return wallet.available_to_cashout_cents + wallet.locked_by_wager_cents;
        }

        return wallet.available_to_cashout_cents;
    });

    const getUserRealBalanceNormalise = computed<string>(() => {
        return currencyView(
            getUserCashoutBalance.value,
            userCurrency.value,
            null,
            // @ts-expect-error -- TS2345: Argument of type 'string' is not assignable to parameter of type 'Currencies | undefined'.
            getSubunitsToUnitsByCode(userCurrency.value),
        ) as string;
    });

    const getUserBonusBalance = computed<number>(() => {
        const wallet = balanceSelectedCurrency.value;

        if (wallet && hasWagerStatus.value) {
            return wallet.amount_cents - wallet.available_to_cashout_cents - wallet.locked_by_wager_cents;
        }

        return getUserCommonBalance.value - getUserCashoutBalance.value;
    });
    const getUserBonusBalanceNormalize = computed(() => {
        return currencyView(getUserBonusBalance.value,
            userCurrency.value, null,
            // @ts-expect-error -- TS2345: Argument of type 'string' is not assignable to parameter of type 'Currencies | undefined'.
            getSubunitsToUnitsByCode(userCurrency.value),
        ) as string;
    });

    const getUserCommonBalance = computed<number>(() => {
        return balanceSelectedCurrency.value?.amount_cents || 0;
    });

    const getUserCommonBalanceNormalize = computed<string>(() => {
        return currencyView(
            getUserCommonBalance.value || 0,
            userCurrency.value,
            null,
            // @ts-expect-error -- TS2345: Argument of type 'string' is not assignable to parameter of type 'Currencies | undefined'.
            getSubunitsToUnitsByCode(userCurrency.value),
        ) as string;
    });

    const hasUserFatWallets = computed<boolean>(() => {
        return userWallets.value.some(({ currency }) => {
            return !isCryptoCurrency.value(currency);
        });
    });

    const getUserTotalWagering = computed<number>(() => {
        const giftStore = useGiftsStore();

        return giftStore.giftsAll.reduce((accum: number, gift): number => {
            if (
                (gift as IGift).currency === userCurrency.value &&
                (gift as IGift).stage === handleBets &&
                (gift as IGift).amount_wager_requirement_cents
            ) {
                return accum + (gift as IGift).amount_wager_requirement_cents;
            }
            return accum;
        }, 0);
    });

    const getUserWager = computed(() => {
        const giftStore = useGiftsStore();

        return giftStore.giftsAll.reduce((accum: number, gift) => {
            if (
                (gift as IGift).currency === userCurrency.value &&
                (gift as IGift).stage === handleBets &&
                (gift as IGift).amount_wager_cents
            ) {
                return accum + (gift as IGift).amount_wager_cents;
            }
            return accum;
        }, 0);
    });

    const percentageWagering = computed<number>(() => {
        if (!getUserTotalWagering.value) {
            return 0;
        }

        return Math.floor((getUserWager.value / getUserTotalWagering.value) * PERCENTS);
    });

    const formatWagering = (value: number): string => currencyView(
        value,
        userCurrency.value,
        null,
        // @ts-expect-error -- TS2345: Argument of type 'string' is not assignable to parameter of type 'Currencies | undefined'.
        getSubunitsToUnitsByCode(userCurrency.value),
    ) as string;

    const wageredNormalise = computed<string>(() => formatWagering(getUserWager.value));
    const totalWageringNormalise = computed<string>(() => formatWagering(getUserTotalWagering.value));

    const getCurrencies = computed(() => {
        return [
            ...(!isCryptoDomain.value || hasUserFatWallets.value ? getCurrencyFiat.value : []),
            ...getCurrencyCrypto.value,
        ];
    });

    // @ts-expect-error Binding element 'data' implicitly has an 'any' type.
    function updateUserBalance({ data }) {
        const newBalanceArray = [ ...balance.value ];
        const indexUpdateCurrencyBalance = newBalanceArray.findIndex(({ currency }) => currency === data.currency);
        newBalanceArray[indexUpdateCurrencyBalance] = data;
        balance.value = newBalanceArray;
    }

    function clearState() {
        balance.value = [];
    }

    function setUserBalance(data: IUserAccount[]) {
        balance.value = data;
    }

    return {
        clearState,

        userCurrency,
        balance,
        userWallets,

        updateUserBalance,

        availableToCashout,
        availableToCashoutUnits,
        availableToCashoutNormalise,
        getUserCashoutBalance,
        getUserRealBalanceNormalise,
        getUserBonusBalance,
        getUserBonusBalanceNormalize,
        getUserCommonBalance,
        getUserCommonBalanceNormalize,

        hasUserFatWallets,

        getUserTotalWagering,
        getUserWager,
        percentageWagering,
        wageredNormalise,
        totalWageringNormalise,
        getCurrencies,
        setUserBalance,
    };
});
