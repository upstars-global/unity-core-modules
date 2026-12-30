import type { Currencies } from "../models/enums/currencies";
import type { IPaymentsMethod } from "../models/PaymentsLib";
import { IGetMethodFieldsResult, IPayloadMethodFields } from "../models/PaymentsLib";
import type { ActionsTransaction } from "./api/DTO/cashbox";
export declare function usePaymentsAPI(): {
    getPaymentMethods: (currency: Currencies, paymentAction: ActionsTransaction) => Promise<IPaymentsMethod[]>;
    getPaymentMethodFields: (payload: IPayloadMethodFields) => Promise<IGetMethodFieldsResult>;
    resetCache: () => Promise<void>;
    isExistPaymentsAPI: () => boolean;
};
