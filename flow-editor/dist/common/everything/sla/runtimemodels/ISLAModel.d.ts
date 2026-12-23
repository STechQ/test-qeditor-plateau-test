import { IExpressionData } from "../../dataType/runtimemodels/IExpression";
import { IStoreModelSla } from "../../store/designtimemodels/IStoreModel";
import { IModelBaseFields } from "../../workflow/runtimemodels/IModel";
export interface ISLAModel extends IModelBaseFields {
    name: string;
    description: string;
    slaInfo: SLABase[];
    initialPriority?: IExpressionData;
    userId?: IExpressionData;
    /** Retry of a failed escalation. Without maxAttempts the batch job try count of the workflow manager environment applies; without the other two, defaultSLARetry. */
    retry?: SLARetry;
    store: IStoreModelSla;
}
export interface SLABase {
    escalationFunctionId: string;
    type: SLAType;
    interval: TimeInterval;
    useBusinessDays: boolean;
    priority?: IExpressionData;
    description: string;
    name: string;
}
export interface TimeInterval {
    days?: IExpressionData;
    hours?: IExpressionData;
    minutes?: IExpressionData;
}
export declare enum SLAType {
    GOAL = "GOAL",
    DEADLINE = "DEADLINE",
    CRITICAL = "CRITICAL"
}
export interface SLARetry {
    /** Number of times an escalation is run, the first run included. */
    maxAttempts?: IExpressionData;
    /** Minutes to wait before the first retry. */
    initialDelay?: IExpressionData;
    /** Multiplier applied to the wait before each further retry. */
    delayFactor?: IExpressionData;
}
export declare const defaultSLARetry: Record<keyof SLARetry, number>;
export declare const defaultSLATypes: SLABase[];
//# sourceMappingURL=ISLAModel.d.ts.map