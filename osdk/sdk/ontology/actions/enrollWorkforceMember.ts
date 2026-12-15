import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrollWorkforceMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    certifications: {
      displayName: 'Certifications';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayName: {
      displayName: 'DisplayName';
      multiplicity: false;
      nullable: false;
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
    hiredAt: {
      displayName: 'HiredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    primaryOccupationCode: {
      displayName: 'PrimaryOccupationCode';
      multiplicity: false;
      nullable: false;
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
    workerId: {
      displayName: 'WorkerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Enroll a new worker into the fleet with identity verification, qualification checks, and initial occupation assignment.
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly certifications?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hiredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly primaryOccupationCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enroll a new worker into the fleet with identity verification, qualification checks, and initial occupation assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrollWorkforceMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrollWorkforceMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enroll a new worker into the fleet with identity verification, qualification checks, and initial occupation assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"string">} [certifications]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [hiredAt]
 * @param {ActionParam.PrimitiveType<"string">} primaryOccupationCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerId
 */
export interface enrollWorkforceMember extends ActionDefinition<enrollWorkforceMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollWorkforceMember';
    description: 'Enroll a new worker into the fleet with identity verification, qualification checks, and initial occupation assignment.';
    displayName: 'Enroll Workforce Member';
    modifiedEntities: {
      WorkforceMember: {
        created: true;
        modified: false;
      };
    };
    parameters: enrollWorkforceMember.ParamsDefinition;
    rid: 'ri.action.enroll-workforce-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enroll-workforce-member';

    signatures: enrollWorkforceMember.Signatures;
  };
  apiName: 'enrollWorkforceMember';
  type: 'action';
  unsanitizedApiName: 'enroll-workforce-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrollWorkforceMember: enrollWorkforceMember = {
  apiName: 'enrollWorkforceMember',
  type: 'action',
  unsanitizedApiName: 'enroll-workforce-member',
  osdkMetadata: $osdkMetadata,
};
