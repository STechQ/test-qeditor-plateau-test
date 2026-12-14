/// <reference types="node" />
import { IApplication, IFolder, ILoggedInUser, IModel, IWorkflowExportItem } from "../../ui/src/domain/model/models";
import { IUserMainInfo, IUser_SUSI } from "./authentication";
import { IFeedbackAttachment, IUserFeedback } from "./feedback";
import { IEditorTypes, IOrganization, IOrganizationCalculatedInfo, IOrganizationCloud, IOrganizationFeatures } from "./membership";
import { IApplicationDetails, IApplicationExportSettings, IModelBodyObject, IDependentModel, IOrganizationActions, ModelAdditionals, ObjectID, IModuleBackend, IModuleVersion, ITags, IOrganizationGroup, IModelInfo, ExtensionType, UsageType, AppSettingsModelKeys, AllModelAdditionalTypes, IApplication as IApplicationDbModel, IModelHistoryInfo, IModelCheckout, ModuleShareType, ModuleShareScope, ForceUpdatePlatform, IMarketplaceModuleUsage, IModelBody, ModuleObjectType } from "./quickCloud";
import { IApplicationVersion, IApplicationVersionArtifacts } from "./applicationVersion";
import { IUserPreferences } from "./userPreference";
import { IMainStatisticInfo } from "../qCloudTemp/backoffice";
import { IRole } from "./authorization";
import { IArtifactInfoDBItem, IExportJobDbItem, IExportJobStepDbItem } from "./exporter";
import { IUserRequest } from "./userRequest";
import { FileSystemModel } from "./modelDatas";
import { ITemplateInfo } from "./template";
import { IInvitationBase } from "./invitation";
import { IAnnouncementDataObj, IAnnouncementServiceObj } from "./announcement";
import { ICodeAssistantResponse } from "@stechquick/algae/lib/qCloudTemp/AIService/codeAssistant";
import { IExternalToken } from "./externalToken";
import { IAppCloud } from "./application";
import { StorageContentType } from "./storageTypes";
import { ModelType } from "../everything/studio/ui/IStudioUIModelBase";
import { ITagDefinition, ITagValue, TagType } from "./tags";
import { IAllOrgGroupApplicationData } from "./organizationGroupApplication";
import { IModelOrigInfo } from "./applicationCopy";
import { OmitTyped } from "../helpers/typeHelper";
import { IWhatsNewDataObj, IWhatsNewServiceObj, IWhatsNewSettingsDataObj, IWhatsNewSettingsServiceObj } from "./whatsNew";
import { IUploadModelsToStorageOptions } from "../clean/domain/useCases/ICloudProviderStorage";
import { IUploadFilesToBucketResult } from "../clean/useCases/cloudProviderStorageCephImpl";
export type VersionIncType = 'Minor' | 'Major' | 'Fix';
export interface IPageable {
    skip: number;
    limit: number;
}
export type ISignInOrganization = {
    name: IOrganization["name"];
    id: IOrganization["id"];
    status?: IOrganization['status'];
    ownerUserIds?: IOrganization["ownerUserIds"];
    organizationGroupId?: IOrganization["organizationGroupId"];
    accountType?: IOrganization["accountType"];
};
export interface ISignInResponse {
    id: IUser_SUSI["id"];
    objectId?: IUser_SUSI["objectId"];
    email: IUser_SUSI["email"];
    name?: string;
    lastName?: string;
    organizations: Array<ISignInOrganization>;
    organizationGroups?: Array<{
        name: IOrganizationGroup["name"];
        ID: IOrganizationGroup["ID"];
        owners: IOrganizationGroup["owners"];
    }>;
    invitations: IListUserInvitationsResponse["invitations"];
    invitationOrganizations: IListUserInvitationsResponse["organizations"];
    userRoles?: Array<IRole>;
    standAloneInfo?: IUser_SUSI["standAloneInfo"];
}
export type IListUserOrganizationsResponse = ISignInOrganization;
export interface IGetOrganizationResponse extends IOrganization {
}
export interface ICreateOrganizationResponse {
    newOrg: IOrganization;
}
export interface IInvitationRequestItem extends IInvitationBase {
}
export interface IInvitationRequest {
    invitations: Array<IInvitationRequestItem>;
}
export interface IDeleteInvitationRequest {
    invitationId: string;
}
export interface IRemoveUserFromOrganizationRequest {
    userId: string;
}
export interface IUpdateOrganizationOwnerRequest {
    userId: string;
    action: "add" | "remove";
}
export interface IBoRemoveUserFromOrganizationRequest {
    userId: string;
    organizationId: string;
}
export interface IListInvitationsResponseItem {
    id: string;
    email: string;
    userId?: string;
    organizationId: IOrganization["id"];
    expireDate: string;
    createDate: string;
    inviter: IUser_SUSI;
}
export interface IListInvitationsResponse {
    invitations: Array<IListInvitationsResponseItem>;
}
export interface IListUserInvitationsResponse {
    invitations: Array<IListInvitationsResponseItem>;
    organizations: Array<{
        id: IOrganization["id"];
        name: IOrganization["name"];
    }>;
}
export interface IGetOrganizationUsersRequest {
    pagination?: IPageable;
}
export interface IBoListOrganizationUsersRequest {
    organizationId: string;
}
export interface IGetOrganizationUsersResponse {
    users: Array<IUser_SUSI>;
}
export interface IBoListOrganizationUsersResponse {
    users: Array<IUser_SUSI>;
    organizations: Array<IOrganization>;
    organizationGroups: Array<IOrganizationGroup>;
}
export interface IUpdateInvitationRequest {
    invitationId: string;
    accept: boolean;
}
export interface IUpdateJoinOrgGroupRequest {
    requestId: string;
    accept: boolean;
    organizationGroupID: string;
}
export interface IGetOrganizationGroupReqRequest {
    type: "joinOrganizationGroup";
    organizationGroupID: string;
}
export interface IGetOrganizationGroupReqResponse {
    id: string;
    organizationName: string | undefined;
    description: string;
    requestingUserEmail: string;
    requestDate: Date;
}
export interface IGetProfileResponse {
    user: IUser_SUSI;
}
export interface IUpdateProfileRequest {
    name: string;
    lastName: string;
    role: string;
}
export interface IUpdateUserInfoRequest {
    userId: string;
    createOrgLimit: number;
}
export interface IUpdateProfileResponse {
    user: IUser_SUSI;
}
export interface IUpdateUserInfoResponse {
    user: IUser_SUSI;
}
export interface IGetPreferencesResponse {
    preferences?: IUserPreferences;
}
export interface IAddOrUpdatePreferencesRequest {
    emailConsent?: boolean;
}
export interface IAddOrUpdatePreferencesResponse {
    preferences: IUserPreferences;
}
export interface IAddFeedbackRequest {
    type: string;
    description: string;
    attachments?: Array<IFeedbackAttachment>;
}
export interface IAddFeedbackResponse {
    feedback: IUserFeedback;
    toEmails: Array<string>;
}
export interface IAddApplicationResponse {
    application: IApplication & {
        details: IApplicationDetails;
    };
    organization: IOrganization;
}
export interface IUpdateApplicationRequestLogo {
    fullName: string;
    dataBase64: string;
    contentType: StorageContentType;
}
export interface IUpdateApplicationRequest {
    ID?: string;
    name?: string;
    description?: string;
    logo?: IUpdateApplicationRequestLogo;
    color?: string;
    ownerUser?: string;
    cloud?: IAppCloud;
    exportSettings?: IApplicationExportSettings;
    updateReason?: "userUpdate" | "appPublish" | "backofficeUpdate" | "appVerCreated";
    mobileUsage?: IUpdateMobileUsage;
    lastReleasedVersion?: string;
    copyApp?: ICopyApp;
    isCopiedApp?: boolean;
}
export interface ICopyApp {
    missingModules?: IMissingModule[];
    orginalPath?: Record<string, {
        path: string;
        name: string;
    }>;
    logoInfo?: IApplicationDbModel["logoInfo"];
}
export interface IMissingModule {
    name: string;
    ID: string;
    currentVersion?: string;
    lastReleasedVersion?: string;
    ownerName: string;
    ownerId?: string;
    ownerType: "application" | "module";
}
export interface IUpdateModelRequest {
    ID: string;
    name?: string;
    ownerUser?: string;
    modelAdditionals?: ModelAdditionals;
    ownerItemId?: IModelInfo["ownerItem"];
    ownerTypeId?: IModelInfo["ownerType"];
    key?: IModelInfo["key"];
    model?: Array<IModelBodyObject>;
    appID?: string;
    checkin?: boolean;
    publish?: boolean;
    release?: boolean;
    shortComment?: string;
    comment?: string;
    isUnmodifiable?: boolean;
    path?: string;
    convertToBlock?: boolean;
    undoCheckOut?: boolean;
    modelType?: ModelType;
    overriddenModel?: {
        ID: string;
        version?: string;
    };
    unversioned?: boolean;
}
export interface IUpdateModelResponse {
    ID: string;
    modifiedCount?: number;
    dependentModels?: Array<IDependentModel>;
    modifiedModel?: Partial<IModelInfo>;
}
export interface IGetModelResponse {
    ID: IModel["ID"];
    name: IModel["name"];
    checkouts?: Array<{
        user: IUserMainInfo;
        date: string;
    }>;
    modelType: IModel["modelType"];
    modelAdditionals: IModel["additionals"];
    model?: Array<IModelBodyObject>;
    path: string;
    size?: number;
    version?: string;
    isUnmodifiable?: boolean;
    usageType?: UsageType;
    /** Private edit'ten Start Working'de (privateEditStorageId) kaldırılan kopyanın içeriği. */
    privateEditBody?: Array<IModelBodyObject>;
}
export interface IGetMainStatisticInfoResponse {
    mainStatistics: IMainStatisticInfo;
}
export interface IGetUserInfoResponse {
    userInfo: IUser_SUSI;
}
export interface IGetOrganizationInfoResponse {
    organizationInfo: IOrganization;
}
export interface IGetApplicationInfoResponse {
    applicationInfo: IApplication;
}
export interface IUpdateApplicationFeaturesResponse {
    applicationRes: IApplication;
}
export interface IGetChatBotResponse {
    responseText: string;
    verifiedUrls: Array<string>;
    followUpQuestions: Array<string>;
}
export interface IGenerateModelContextItem {
    id: string;
    name: string;
    modelType: string;
    summary?: string;
    body?: string;
}
export interface IGenerateModelRequest {
    prompt: string;
    appId: string;
    context: Array<IGenerateModelContextItem>;
}
export interface IGenerateModelResponse {
    jobId: string;
}
export interface ICortexAgentRequest {
    mode: "llm-step" | "backend-loop";
    prompt?: string;
    appId: string;
    messages?: unknown[];
    tools?: unknown[];
    system?: string;
    maxTurns?: number;
}
export interface ICortexAgentResponse {
    finalText?: string;
    metrics?: unknown;
    tokens?: unknown;
    usd?: number;
    content?: string;
    toolCalls?: unknown[];
}
export interface IGeneratedModelItem {
    id: string;
    modelType: string;
    name: string;
    path: string;
    model: Array<{
        key: string;
        model: unknown;
    }>;
    dependentModels: Array<{
        modelId: string;
    }>;
    failed?: boolean;
    failReason?: string;
}
export interface IGenerateModelBundle {
    assistantText: string;
    models: Array<IGeneratedModelItem>;
    tokens: {
        input: number;
        output: number;
    };
}
export interface IGetCodeAssistantResponse {
    response: ICodeAssistantResponse["refactorResponse"] | ICodeAssistantResponse["explainResponse"] | ICodeAssistantResponse["responseError"];
}
export interface IGetCreateUIResponse {
    jobId: string;
}
export interface IGetAIJobResponse {
    requestedJob: string;
    status: 'InProgress' | 'Completed' | 'Failed';
    response?: {
        qjson?: string;
        error?: {
            errorMsg: string;
        };
        /** Üretim sırasında anlık ilerleme mesajı (InProgress'te dolu olabilir). */
        progress?: string;
    };
    error?: string;
}
export interface IListUsersResponse {
    users: Array<IUser_SUSI>;
    organizations?: Array<IOrganization>;
    organizationGroups?: Array<IOrganizationGroup>;
}
export interface IListOrganizationsResponse {
    organizations: Array<IOrganization>;
    organizationGroups?: Array<IOrganizationGroup>;
    users?: Array<IUser_SUSI>;
    tags?: Array<ITags>;
}
export interface IListOrganizationGroupsResponse {
    organizationGroups: Array<IOrganizationGroup>;
}
export interface IListApplicationsResponse {
    applications: Array<IApplication>;
}
export interface IListModelInfoResponse {
    modelInfos: Array<IModelInfo>;
}
export interface IListModelInfoRequest {
    organizationId: string;
}
export interface IListApplicationsRequest {
    organizationId: string;
}
export interface IBoListApplicationsRequest {
    organizationId: string;
}
export interface IBoListApplicationsResponse {
    applications: Array<IApplication>;
    modelInfos: Array<IModelInfo>;
    modules: Array<IModuleBackend>;
    moduleVersions: Array<IModuleVersion>;
}
export interface IBoUpdateOrganizationRequest {
    organizationId: string;
    accountType?: "premium" | "beta";
    createAppLimit: number;
    actions: IOrganizationActions;
    applications: IEditorTypes;
    environmentPrefix: string;
    features: IOrganizationFeatures;
    tags: Array<ITags['ID']>;
    organizationGroupId: string;
}
export interface IBoUpdateOrganizationResponse {
    organizationRes: IOrganization;
}
export interface IBoGetAzureCredentialsRequest {
}
export interface IBoGetAzureCredentialsResponse {
    subscriptionId: string;
}
export interface IBoInitializeStudioStoreRequest {
}
export interface IBoInitializeStudioStoreResponse {
    cloud: IOrganizationCloud;
}
export interface IBoImportStudioStoreModuleResponse {
    importId: string;
}
export interface IBoGetStudioStoreImportStatusResponse {
    state: "waiting" | "running" | "done" | "failed";
    result?: {
        moduleID: ObjectID;
        version: string;
        modelHistoryCount: number;
    };
    error?: string;
}
export interface IBoGetStudioStoreStatusRequest {
}
export interface IStudioStoreModuleVersionStatus {
    version: string;
    createDate: Date;
    unreleased?: boolean;
    modelVersionCount: number;
}
export interface IStudioStoreModuleUsageStatus {
    applicationID: ObjectID;
    version?: string;
    lastImportedDate?: Date;
}
export interface IStudioStoreModuleStatus {
    moduleID: ObjectID;
    name: string;
    latestVersion?: string;
    studioVersionBound?: boolean;
    versions: Array<IStudioStoreModuleVersionStatus>;
    modelVersionCount: number;
    totalSize: number;
    usages: Array<IStudioStoreModuleUsageStatus>;
}
export interface IBoGetStudioStoreStatusResponse {
    initialized: boolean;
    storageType: "azure" | "ceph";
    cloud?: IOrganizationCloud;
    modules: Array<IStudioStoreModuleStatus>;
}
export interface IAddDeleteOrganizationJobRequest {
    organizationId: string;
}
export interface IAddDeleteOrganizationJobResponse {
    job: IExportJobDbItem;
}
export interface IAddTagRequest {
    name: string;
    description?: string;
}
export interface IUpdateTagRequest {
    ID: string;
    tag: {
        name?: string;
        description?: string;
    };
}
export interface IBoRemoveTagFromOrganizationRequest {
    organizationId: string;
    tagId: string;
}
export interface IRelaseModuleRequest {
    applicationID: string;
    moduleID: ObjectID;
    moduleVersionIncType: 'Minor' | 'Major' | 'Fix';
    models: Array<{
        modelID: string;
        version: string;
    }>;
    selectedModuleIDs?: Array<string>;
    basedVersion?: string;
    description: string;
    unreleased?: boolean;
    shareScope?: ModuleShareScope;
    studioVersionBound?: boolean;
}
export interface IUpdateModulParams {
    name?: string;
    description?: string;
    prefix?: string;
    ownerUser?: ILoggedInUser;
    shareType?: ModuleShareType;
    applicationID?: string;
    shareScope: ModuleShareScope;
}
export interface IAppendOuterOrg {
    outerOrg?: boolean;
}
export interface IAttachModuleToAppRequest extends IAppendOuterOrg {
    applicationID: string;
    moduleID: ObjectID;
    version?: string;
    updateStrategy?: string;
}
export interface IAttachModuleToModule {
    applicationID: string;
    moduleID: string;
    version: string;
    selectedParentModuleID: string;
    fullPath?: string;
    outerOrg?: boolean;
}
export interface IUpdateImportedModuleVersionRequest extends IAttachModuleToAppRequest {
    version: string;
    selectedParentModuleID?: string;
}
export interface ICompareModuleVersionsRequest {
    moduleID: string;
    sourceVersion: string;
    targetVersion: string;
    shareScope?: ModuleShareScope;
}
export interface ICheckModuleImportConflictsRequest {
    moduleID: string;
    version: string;
    outerOrgId?: string;
    fromMarketplace?: boolean;
}
export interface ICheckModuleImportConflictsResponse {
    conflicts: Array<IModelImportConflict>;
}
export interface IGetModuleMarketplaceUsagesRequest {
    moduleID: string;
}
export interface IGetModuleMarketplaceUsagesResponse {
    usages: Array<IMarketplaceModuleUsage>;
}
export interface IListMarketplaceModuleVersionsResponseItem extends IModuleVersion {
    studioIncompatible?: boolean;
}
export interface IListModuleUsedAppsRequest {
    moduleID: string;
    shareScope?: ModuleShareScope;
}
export interface IModuleAppUsage {
    applicationID: ObjectID;
    applicationName: string;
    organizationName?: string;
    description?: string;
    importedVersion?: string;
    updateStrategy?: string;
    parentModuleID?: ObjectID;
    addedBy: string;
    addedDate: Date;
}
export interface IListModuleUsedAppsResponse {
    usages: Array<IModuleAppUsage>;
}
export interface IModelImportConflict {
    modelID: string;
    modelName: string;
    ownerType: "application" | "module";
    ownerName: string;
    usedByApps: Array<string>;
}
export interface ICheckExistenceOfModuleVersionResponse {
    majorExist: boolean;
    minorExist: boolean;
    fixExist: boolean;
}
export interface IAddUserStandAloneInfoRequest {
    orgGroup: string;
    appName: string;
    shellInfo: string;
    reason: string;
    lastOpenedDate?: Date;
}
export interface IAddUserPremiumAccountRequestRequest {
    orgDevCount: string;
    phoneNumber: string;
    companyName: string;
}
export interface IAddUserPremiumAccountRequestResponse {
    request: IUserRequest;
}
export interface IListUserRequestsResponse {
    requests: Array<IUserRequest>;
    organizations: Array<IOrganization>;
    users: Array<IUser_SUSI>;
}
export interface IAddServiceDesignerLogRequest {
    username: string;
    logs: [
        {
            time: Date;
        }
    ];
}
export interface IAddOrganizationGroupRequest {
    name: string;
    description?: string;
    features?: IOrganizationFeatures;
    applications?: IEditorTypes;
    createMainOrg: boolean;
}
export interface IAddOrganizationGroupResponse {
    organizationGroup: IOrganizationGroup;
}
export interface IAddOrganizationToGroupRequest {
    organizationId: string;
    organizationGroupId: string;
}
export interface IAddOrganizationToGroupResponse {
    organization: IOrganization;
    organizationGroup: IOrganizationGroup;
}
export interface IDeleteOrganizationFromGroupRequest {
    organizationId: string;
}
export interface IDeleteOrganizationFromGroupResponse {
    organization: IOrganization;
}
export interface IGetOrganizaionGroupDetailsOptions {
    includeUsers?: boolean;
    includeModules?: boolean;
    includeModuleVersions?: boolean;
}
export interface IGetOrganizaionGroupDetailsRequest {
    organizationGroupId: string;
    options?: IGetOrganizaionGroupDetailsOptions;
}
export interface IGetOrganizaionGroupDetailsResponse {
    organizationGroup: IOrganizationGroup;
    organizations: Array<IOrganization>;
    allOrganizations: Array<IOrganization>;
    users: Array<IUser_SUSI>;
    organizationApplications: Array<IOrganizationGroupDetailsOrganizationApplications>;
    allOrganizationGroups: Array<IOrganizationGroup>;
    owners: Array<IUser_SUSI>;
}
export interface IGetOrganizaionGroupDetailsByUserTypeResponse {
    organizationGroup: IOrganizationGroup;
    organizations: Array<IOrganization>;
    users?: Array<IUser_SUSI>;
    organizationApplications?: Array<IOrganizationGroupDetailsOrganizationApplications>;
    tagDefinitions?: Array<ITagDefinition>;
}
export interface IOrganizationGroupExtended extends ISignInOrganization {
    licensed?: 'LICENSED' | 'Demo Org' | 'Free';
    organizationGroupName?: string;
    createdBy?: string;
}
export interface IOrganizationGroupDetailsOrganizationApplications extends IBoListApplicationsResponse {
    organizationId: string;
}
export interface IUpdateOrganizaionGroupRequest {
    ID: string;
    organizationGroup: {
        name?: string;
        description?: string;
        features?: IOrganizationFeatures;
        applications?: IEditorTypes;
    };
}
export interface IUpdateOrganizaionGroupOwnersRequest {
    ID: string;
    action: 'add' | 'remove';
    invitations?: Array<IInvitationRequestItem>;
    removeOwnerId?: string;
}
export interface IGetFileSystemModelsResponse {
    models: Array<FileSystemModel>;
}
export interface IXlsxExportRequest {
    rows: Array<any>;
    columns: Array<{
        header: string;
        key: string;
        width?: number;
    }>;
    options: {
        sheetName?: string;
        freezeFirstRow?: boolean;
        setFilterToFirstRow?: boolean;
    };
}
export interface IGetAIResponsiveSuggestionsRequest {
    layoutModel: object;
}
export interface IGetAIResponsiveSuggestionsResponse {
    suggestions: object;
}
export interface IUpdateMobileUsage {
    isMobileTemplateUsed?: boolean;
    isMobilePublished?: boolean;
}
export interface IListChildItemsResponse {
    items: Array<IModelInfo>;
}
export interface IAddModelFromTemplateRequest {
    modelInfoID: ITemplateInfo["ID"];
    modelType: ModelType;
    name: string;
    ownerItem: ObjectID;
    ownerType: IModelInfo["ownerType"];
    path: string;
    modelAdditionals: ModelAdditionals;
    version?: string;
}
export interface IAddModelFromTemplateResponse {
    createdModel: IModelInfo;
}
export interface IAddModelRequest {
    ID?: string;
    name: string;
    ownerItem: ObjectID;
    ownerType: IModelInfo["ownerType"];
    model: Array<IModelBodyObject>;
    modelAdditionals: AllModelAdditionalTypes;
    modelType: ModelType;
    modelID?: string;
    extension?: ExtensionType;
    usageType?: UsageType;
    key?: AppSettingsModelKeys;
    migrated?: boolean;
    origInfo?: IModelOrigInfo;
    path: string;
    appID?: ObjectID;
    checkouts?: Array<IModelCheckout>;
    version?: string;
    overriddenModel?: IModelInfo['overriddenModel'];
    dependentModels?: IDependentModel[];
}
interface IAddModelResponseNewModel extends IModelInfo {
    path: NonNullable<IModelInfo["path"]>;
}
export interface IAddModelResponse {
    newModel: IAddModelResponseNewModel;
}
export interface IAddModelMultipleRequest {
    models: IAddModelRequest[];
}
export interface IAddModelMultipleResponse {
    newModels: IAddModelResponseNewModel[];
}
export interface IUpdateOrganizationsCalculatedInfoRequest {
    values: Array<{
        orgId: string;
        calcInfo: IOrganizationCalculatedInfo;
    }>;
}
export interface IUndoCheckoutRequest {
    ID: IModelInfo["ID"];
}
export interface IUndoCheckoutResponse {
    modelData: FileSystemModel;
}
export interface IDeleteFolderRequest {
    name: string;
    path: string;
    ownerId: string;
    appID: ObjectID;
}
export interface IDeleteFolderResponse {
    deletedCount: number;
}
export interface IUpdateFolderRequest {
    source: {
        name: IFolder["name"];
        path: IFolder["path"];
        ownerId: IFolder["owner"]["ID"];
    };
    target: {
        address?: {
            name: IFolder["name"];
            path: IFolder["path"];
        };
        owner?: {
            id: IFolder["owner"]["ID"];
            type: IFolder["owner"]["objectType"];
        };
    };
}
export interface IUpdateFolderResponse {
    updatedModelOwnerId?: IModel["owner"]["ID"];
    updatedModelOwnerTypes?: IModel["owner"]["objectType"];
    updatedModels: Array<{
        ID: IModel["ID"];
        path?: IModel["path"];
    }>;
}
export interface IBoAddAnnouncementRequest {
    text: IAnnouncementServiceObj["text"];
    startDate?: IAnnouncementServiceObj["startDate"];
    endDate?: IAnnouncementServiceObj["endDate"];
    isActive: IAnnouncementServiceObj["isActive"];
    displayType: IAnnouncementServiceObj["displayType"];
}
export interface IBoAddAnnouncementResponse {
    announcement: IAnnouncementDataObj;
}
export interface IBoAddAnnouncementResponseConsumer {
    announcement: IAnnouncementServiceObj;
}
export interface IBoUpdateAnnouncementRequest {
    id: IAnnouncementServiceObj["id"];
    text?: IAnnouncementServiceObj["text"];
    startDate?: IAnnouncementServiceObj["startDate"];
    endDate?: IAnnouncementServiceObj["endDate"];
    isActive?: IAnnouncementServiceObj["isActive"];
    displayType?: IAnnouncementServiceObj["displayType"];
}
export interface IBoUpdateAnnouncementResponse {
    announcement: IAnnouncementDataObj;
}
export interface IBoUpdateAnnouncementResponseConsumer {
    announcement: IAnnouncementServiceObj;
}
export interface IBoUpdateAnnouncementConsumerResponse {
    announcement: IAnnouncementDataObj;
}
export interface IBoUpdateAnnouncementConsumerResponseConsumer {
    announcement: IAnnouncementServiceObj;
}
export interface IBoDeleteAnnouncementRequest {
    id: IAnnouncementServiceObj["id"];
}
export interface IBoListAnnouncementsResponse {
    announcements: Array<IAnnouncementDataObj>;
}
export interface IBoListAnnouncementsResponseConsumer {
    announcements: Array<IAnnouncementServiceObj>;
}
export interface IListAnnouncementsResponse {
    announcements: Array<IAnnouncementDataObj>;
}
export interface IListAnnouncementsResponseConsumer {
    announcements: Array<IAnnouncementServiceObj>;
}
export interface IWhatsNewImage {
    fullName: string;
    dataBase64: string;
    contentType: StorageContentType;
}
export interface IBoAddWhatsNewRequest {
    title: IWhatsNewServiceObj["title"];
    description: IWhatsNewServiceObj["description"];
    image?: IWhatsNewImage;
    imageUrl?: string;
}
export interface IBoAddWhatsNewResponse {
    whatsNew: IWhatsNewDataObj;
}
export interface IBoAddWhatsNewResponseConsumer {
    whatsNew: IWhatsNewServiceObj;
}
export interface IBoUpdateWhatsNewRequest {
    id: IWhatsNewServiceObj["id"];
    title?: IWhatsNewServiceObj["title"];
    description?: IWhatsNewServiceObj["description"];
    image?: IWhatsNewImage;
    removeImage?: boolean;
    imageUrl?: string;
}
export interface IBoUpdateWhatsNewResponse {
    whatsNew: IWhatsNewDataObj;
}
export interface IBoUpdateWhatsNewResponseConsumer {
    whatsNew: IWhatsNewServiceObj;
}
export interface IBoDeleteWhatsNewRequest {
    id: IWhatsNewServiceObj["id"];
}
export interface IBoListWhatsNewResponse {
    whatsNews: Array<IWhatsNewDataObj>;
}
export interface IBoListWhatsNewResponseConsumer {
    whatsNews: Array<IWhatsNewServiceObj>;
}
export interface IBoUpdateWhatsNewSettingsRequest {
    popupName: IWhatsNewSettingsServiceObj["popupName"];
    startDate?: IWhatsNewSettingsServiceObj["startDate"];
    endDate?: IWhatsNewSettingsServiceObj["endDate"];
}
export interface IBoGetWhatsNewSettingsResponse {
    settings: IWhatsNewSettingsDataObj;
}
export interface IBoGetWhatsNewSettingsResponseConsumer {
    settings: IWhatsNewSettingsServiceObj;
}
export interface IBoUpdateWhatsNewSettingsResponse {
    settings: IWhatsNewSettingsDataObj;
}
export interface IBoUpdateWhatsNewSettingsResponseConsumer {
    settings: IWhatsNewSettingsServiceObj;
}
export interface IReleaseApplicationRequest {
    appID: ObjectID;
    appVersionIncType: VersionIncType;
    models: Array<{
        modelID: string;
        version: string;
        modelName: string;
        path: string;
        ownerType?: "module" | "application";
        ownerName?: string;
    }>;
    shortComment?: string;
    basedVersion?: string;
}
export interface IDeleteApplicationVersionRequest {
    versionID: ObjectID;
}
export interface IDeleteApplicationVersionResponse {
    versionID: ObjectID;
}
export interface IGenerateTokenRequest {
    appID: ObjectID;
}
export interface IGenerateTokenResponse {
    ID: ObjectID;
    appID: ObjectID;
    externalToken: IExternalToken;
}
export interface IDeleteTokenRequest {
    appID: ObjectID;
    token: string;
}
export interface IDeleteTokenResponse {
    ID: ObjectID;
    deleted: boolean;
}
export interface IGetAppInfoWtihTokenRequest {
    token?: string;
    isMock?: boolean;
}
export interface IGetAppInfoWithTokenResponse {
    application?: {
        ID: IApplicationDbModel["ID"];
        name: IApplicationDbModel["name"];
        createDate: IApplicationDbModel["createDate"];
        createdBy: IApplicationDbModel["createdBy"];
        updateDate?: IApplicationDbModel["updateDate"];
        updatedBy?: IApplicationDbModel["updatedBy"];
    };
    token: string;
}
export interface IGetAppActiveTokenResponse {
    tokenCount: number;
    token?: string;
}
export interface IGetAppActiveTokenResponse {
    tokenCount: number;
    token?: string;
}
export interface IGetApplicationVersionsRequest {
    applicationId?: string;
    token?: string;
    isMock?: boolean;
}
export interface IGetApplicationVersionsResponse {
    versions: Array<IApplicationVersion>;
    token: string;
}
export interface IUpdateApplicationVersionRequest {
    versionId: string;
    artifactId: string;
    organizationId: string;
}
export interface IAddAppVersionPackJobRequest {
    appVersionID: string;
}
export interface IGetAppVersionArtifactInfoWithTokenRequest {
    token?: string;
    appVersionId?: string;
    artifactType?: keyof IApplicationVersionArtifacts;
}
export interface IGetAppVersionArtifactInfoWithTokenResponse {
    artifactUrl: string;
}
export interface IUpdateStrategyInfo {
    moduleId: string;
    moduleName: string;
    moduleStrategy: string;
    moduleVersion: string;
}
export interface ICreateWorkflowExportJobRequest {
    jobID: string;
    appID: string;
    items: Array<IWorkflowExportItem>;
    updateStrategyInfos?: Array<IUpdateStrategyInfo>;
}
interface ICreateRawExportJobBaseRequest {
    jobID: string;
    appID: string;
}
export type ICreateRawExportJobRequest = ICreateRawExportJobBaseRequest & ({
    type?: "application";
    includeHistory: boolean;
} | {
    type: "moduleVersion";
    moduleID: string;
    version: string;
});
export interface IModuleExportItem {
    ID: string;
    version: string;
}
export interface ICreateWorkflowModuleExportJobRequest {
    jobID: string;
    appID: string;
    module: IModuleExportItem;
}
export interface IGetFileSystemModelsRequest {
    fileSystemIds: Array<string | {
        id: string;
        version: string;
    }>;
}
export interface IListTreeViewItemsRequest {
    applicationID: string;
    moduleFilter?: {
        modules: Array<string>;
        appendApp: boolean;
    };
    moduleID?: string;
}
export interface ICreateTagDefinitionRequest {
    mainOrganizationId: ObjectID;
    tag: {
        targets: {
            apps: {
                isRequired: boolean;
            };
        };
        type: TagType;
        name: string;
        description: string;
        createdBy: string;
        ownerUser: ObjectID;
    };
}
export interface ICreateTagDefinitionResponse {
    tagDefinition: ITagDefinition;
}
export interface IDeleteTagDefinitionRequest {
    mainOrganizationId: ObjectID;
    tagDefId: ObjectID;
}
export interface IDeleteTagDefinitionResponse {
    deletedTagId: ObjectID;
}
export interface IUpdateTagDefinitionRequest {
    mainOrganizationId: ObjectID;
    ID: ObjectID;
    tag: {
        targets: {
            apps: {
                isRequired: boolean;
            };
        };
        type: TagType;
        description: string;
    };
}
export interface IUpdateTagDefinitionResponse {
    tagDefinition: ITagDefinition;
}
export interface ISaveTagValuesRequest {
    appID: ObjectID;
    mainOrganizationID: ObjectID;
    updatedTags: ITagValue[];
}
export type IArtifactInfoDBItemDTO = OmitTyped<IArtifactInfoDBItem, "ID"> & {
    ID: string;
};
export interface ISaveTagValuesResponse {
}
export interface IUpsertAllOrgApplicationsRequest {
    applications: Array<IAllOrgGroupApplicationData>;
}
export interface IListAllOrgApplicationsRequest {
    mainOrganizationID: ObjectID;
}
export interface IListAllOrgApplicationsResponse {
    applications: Array<IAllOrgGroupApplicationData>;
}
export type IListExportJobStepsResponse = Array<IExportJobStepDbItem>;
export interface ICloneOrgResponseModelInfoBase {
    /**
     * <<modelId/modelBodyKey>> veya <<path/fullName>>
     */
    path: NonNullable<IModelInfo["path"]>;
    modelType: IModelInfo["modelType"];
    /**
     * Bu 02.08.2025'de henüz geçerli değil (api prod çıkmadı daha)
     */
    modelName: IModelInfo["name"];
}
export interface ICloneOrgResponseModelHistoryInfo extends ICloneOrgResponseModelInfoBase {
    type: "hist";
    modelID: IModelHistoryInfo["modelID"];
    historyType: IModelHistoryInfo["historyType"];
}
export interface ICloneOrgResponseModelInfoNorm extends ICloneOrgResponseModelInfoBase {
    type: "norm";
}
export type ICloneOrgResponseModelInfo = ICloneOrgResponseModelHistoryInfo | ICloneOrgResponseModelInfoNorm;
export interface ILegacyRequests {
    cloneOrgRequest: {
        organizationId: string;
        legacyVersion: string;
        legacyDeleteVersion?: string;
    };
    cloneOrgResponse: {
        orgModelPaths: Array<ICloneOrgResponseModelInfoNorm>;
        orgModelHistoryPaths: Array<ICloneOrgResponseModelHistoryInfo>;
        cloneMessages: Array<{
            msg: string;
            level: "log" | "warning";
        }>;
    };
    listOrganizationsRequest: {};
    listOrganizationsResponse: {
        organizations: Array<IOrganization>;
    };
}
export interface IOnPremRequests {
    cloneOrgRequest: {
        organizationId: string;
    };
    cloneOrgResponse: {
        modelPaths: Array<string>;
    };
    readOrgRequest: {
        organizationId: string;
    };
    readOrgResponse: {
        orgTableValues: Record<string, Buffer>;
    };
    createCollectionsRequest: {
        organizationId: string;
        collections: any;
    };
    createCollectionsResponse: {
        messages: Array<{
            msg: string;
            level: "log" | "warning" | "error";
        }>;
    };
    createCephModelRequest: {
        options: IUploadModelsToStorageOptions;
        files: any;
    };
    createCephModelResponse: {
        result: IUploadFilesToBucketResult | void;
    };
    createGetCephModelRequest: {
        organizationId: string;
        modelPaths: Array<string>;
    };
    createGetCephModelResponse: {
        result: Array<IModelBody>[];
    };
    createAzureModelRequest: {
        options: IUploadModelsToStorageOptions;
        files: any;
    };
    createAzureModelResponse: {
        result: IUploadFilesToBucketResult | void;
    };
    listOrganizationsRequest: {};
    listOrganizationsResponse: {
        organizations: Array<IOrganization>;
    };
}
export interface IUpsertForceUpdateConfigRequest {
    platform: ForceUpdatePlatform;
    minVersion: string;
    latestVersion: string;
    minOsVersion?: string;
    updateUrl: string;
    messageTitle: string;
    message: string;
}
export interface IVersionCheckResponse {
    minVersion: string;
    latestVersion: string;
    minOsVersion?: string;
    updateUrl: string;
    title: string;
    message: string;
}
export interface IOverrideModelResponse {
    modelInfo: IModelInfo;
    modelBody: Array<IModelBody>;
}
export interface IOverrideModelRequest {
    applicationID: ObjectID;
    modelInfo: {
        ID: ObjectID;
        version: string;
        ownerItem: ObjectID;
        ownerType: ModuleObjectType;
    };
}
export interface IListModulesRequest {
    applicationID?: ObjectID;
    outerOrgId?: string;
    selectedParentModuleID?: ObjectID;
}
export interface IListModulesResponse {
    modules: Array<{
        module: IModuleBackend;
        additionalFieldsForUI?: {
            latestVersion?: string;
            shareScope?: ModuleShareScope;
            unreleased?: boolean;
        };
    }>;
}
export {};
//# sourceMappingURL=symDtoObjects.d.ts.map