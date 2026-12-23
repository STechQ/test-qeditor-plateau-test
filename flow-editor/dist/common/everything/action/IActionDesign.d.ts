import { IModelBaseFields } from "../workflow/runtimemodels/IModel";
import { IStoreMapping } from "../store/runtimemodels/IStoreMapping";
import { IStoreModelForFlow } from "../store/runtimemodels/IStoreModel";
import { IVariableAny } from "../dataType/runtimemodels/IVariable";
export type IActionDesign = IModelBaseFields & {
    type: "action";
    name: string;
    actions: Array<IActionItem>;
};
export interface IActionFunction {
    id: string;
    mapping: IStoreMapping;
}
export type IActionStore = Pick<IStoreModelForFlow, "input"> & {
    output: {
        sessionResponse?: IVariableAny;
    };
};
export type IActionMapping = Pick<IActionStore, "input"> & Pick<IStoreMapping, "inParamMapping">;
export interface IActionItem {
    /** Unique action identifier (e.g., "approve", "review"). Displayed as "Name" in UI. */
    id: string;
    privileges: Array<string>;
    description?: string;
    /** QJSON design reference, format: `<<qjson:{modelId}>>` */
    designId?: string;
    store?: IActionStore;
    function: IActionFunction;
}
//# sourceMappingURL=IActionDesign.d.ts.map