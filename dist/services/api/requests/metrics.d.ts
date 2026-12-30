import type { IUtmMetrics } from "../../../models/utmMetrics";
import { IErrorsValidationForm } from "../DTO/metrics";
export declare function sendMetricsErrorsValidationForm(data: IErrorsValidationForm): Promise<void>;
export declare function sendTransactionToCovery(data: any): Promise<import("../http").HttpResponse<unknown>>;
export declare function sendUtmSetMetrics(utmMetrics: IUtmMetrics): Promise<import("../http").HttpResponse<unknown> | undefined>;
export declare function sendUtmSendMetrics(utmMetrics: IUtmMetrics): Promise<import("../http").HttpResponse<unknown> | undefined>;
export declare enum UtmMetricsActions {
    SET_UTM = "setUtm",
    SEND_UTM = "sendUtm"
}
export declare function getUtmMetricsLogAction(actionType: any): void;
declare const _default: {};
export default _default;
