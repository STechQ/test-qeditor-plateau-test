import { IActionStore } from "./IActionDesign";
import { IStoreModelForFlow } from "../store/runtimemodels/IStoreModel";
import { IVariableAny } from "../dataType/runtimemodels/IVariable";
import { IExpressionData } from "../dataType/runtimemodels/IExpression";
import { IStoreMapping, IStoreOutParameterMapping } from "../store/runtimemodels/IStoreMapping";
export declare const sessionResponse: IVariableAny;
export declare function getActionStore(store?: Pick<IActionStore, "input">): IActionStore;
export declare function isActionMappingAssigned(mapping?: IExpressionData): boolean;
export declare function getActionFunctionMapping(store: Pick<IStoreModelForFlow, "input" | "output">, existing?: IStoreMapping): IStoreMapping;
export declare function isSessionResponseMapping(row: IStoreOutParameterMapping): boolean;
export declare function getActionTaskInputMapping(input: IActionStore["input"], existing?: IStoreMapping["inParamMapping"]): IStoreMapping["inParamMapping"];
//# sourceMappingURL=actionMapping.d.ts.map