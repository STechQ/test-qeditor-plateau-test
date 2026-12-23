import { IStoreMapping } from "../../store/runtimemodels/IStoreMapping";
export type IActionReference = {
    actionId: string;
    label?: string;
    visibilityRule?: string;
    uniqueKeys?: Array<string>;
    mapping?: Pick<IStoreMapping, "inParamMapping"> & Partial<Pick<IStoreMapping, "outParamMapping">>;
};
//# sourceMappingURL=IActionReference.d.ts.map