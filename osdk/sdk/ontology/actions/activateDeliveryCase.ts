import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateDeliveryCase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseId: {
      displayName: 'CaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    caseName: {
      displayName: 'CaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dmnDecisionTable: {
      displayName: 'DmnDecisionTable';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roboticsEnabled: {
      displayName: 'RoboticsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workflowDefinition: {
      displayName: 'WorkflowDefinition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Transition a draft delivery case to active status, enabling BPMN workflow execution and DMN decision routing.
   */
  export interface Params {
    readonly caseId: ActionParam.PrimitiveType<'string'>;

    readonly caseName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dmnDecisionTable?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly roboticsEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workflowDefinition: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition a draft delivery case to active status, enabling BPMN workflow execution and DMN decision routing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateDeliveryCase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateDeliveryCase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition a draft delivery case to active status, enabling BPMN workflow execution and DMN decision routing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} caseId
 * @param {ActionParam.PrimitiveType<"string">} caseName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dmnDecisionTable]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [roboticsEnabled]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workflowDefinition
 */
export interface activateDeliveryCase extends ActionDefinition<activateDeliveryCase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateDeliveryCase';
    description: 'Transition a draft delivery case to active status, enabling BPMN workflow execution and DMN decision routing.';
    displayName: 'Activate Delivery Case';
    modifiedEntities: {
      ServiceDeliveryCase: {
        created: true;
        modified: false;
      };
    };
    parameters: activateDeliveryCase.ParamsDefinition;
    rid: 'ri.action.activate-delivery-case';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-delivery-case';

    signatures: activateDeliveryCase.Signatures;
  };
  apiName: 'activateDeliveryCase';
  type: 'action';
  unsanitizedApiName: 'activate-delivery-case';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateDeliveryCase: activateDeliveryCase = {
  apiName: 'activateDeliveryCase',
  type: 'action',
  unsanitizedApiName: 'activate-delivery-case',
  osdkMetadata: $osdkMetadata,
};
