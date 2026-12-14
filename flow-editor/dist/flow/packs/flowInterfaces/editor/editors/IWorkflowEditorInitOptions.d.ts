import type { IInitOptions } from "./IFlowEditorProgram";
export interface IWorkflowEditorInitOptions extends IInitOptions {
    ui?: IInitOptions["ui"] & {
        onSwimlaneIdsRequire?: (modelID: string) => Promise<string[] | undefined>;
    };
}
//# sourceMappingURL=IWorkflowEditorInitOptions.d.ts.map