import { Currencies } from "../../../models/enums/currencies";

export enum ActionsTransaction {
    DEPOSIT = "deposit",
    CASHOUT = "cashout"
}

export enum TypeSystemPayment {
    TYPE_SYSTEM_PAYMENT = "PAYMENT",
    TYPE_SYSTEM_PAYOUT = "PAYOUT",
}

export enum IPlayerPaymentState {
    canceled = "canceled",
    declined = "declined",
    rejected = "rejected",
    recalled = "recalled",
    succeeded = "succeeded",
    pending = "pending",
    processing = "processing",
    reserved = "reserved",
}

export interface IPlayerPayment {
    id: number;
    amount_cents: number;
    currency: Currencies;
    action: ActionsTransaction;
    payment_system: string;
    recallable: boolean;
    created_at: string;
    finished_at: string;
    system_name: string;
    state: IPlayerPaymentState;
    brand: string;
    success: boolean;
    cancellation_reason?: string;
}

export interface TransactionMetricInfo {
    type: ActionsTransaction,
    isSuccessTransaction: boolean,
    paymentSystem: string,
    amount: string,
    currency: string
}

export interface ICashboxPresets {
    userGroups: {
      [userID: string]: Record<Currencies, string[]>,
    },
    global: Record<Currencies, string[]>
}

export interface IWithdrawRestrictionsConfig {
    enabled: boolean
    geos: string[]
}

export interface IManageWithdrawConfig {
    unverifiedUsersGeo: IWithdrawRestrictionsConfig
    kycAlert: IWithdrawRestrictionsConfig
    multiAccAlert: IWithdrawRestrictionsConfig
}

export interface IDepositWager {
    currency: Currencies;
    // Required wager amount
    amount_wager_requirements_cents_decimal: string;
    // Sum of bets made from this deposit
    amount_wager_cents_decimal: string;
    // Amount locked for withdrawal while the wager is not completed
    amount_locked_cents_decimal: string;
    // Wager multiplier (X) for the deposit, depends on configured groups
    wager_multiplier: string;
    // Deposit transaction ID
    payment_id: number;
    // Deposit amount
    deposit: string;
    payment_finished_at: string;
}

export interface IDepositWagerNormalised extends IDepositWager {
    amountWagerRequirementsNormalise: string;
    amountWagerNormalise: string;
    amountLockedNormalise: string;
    depositNormalise: string;
}

export default {};
