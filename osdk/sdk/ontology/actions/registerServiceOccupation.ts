import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerServiceOccupation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    occupationTitle: {
      displayName: 'OccupationTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    occupationTitleJa: {
      displayName: 'OccupationTitleJa';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    skillLevel: {
      displayName: 'SkillLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    wageBandMax: {
      displayName: 'WageBandMax';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    wageBandMin: {
      displayName: 'WageBandMin';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Create or update a new ISCO-08 occupation profile within major group 5, validating the code against the official ILO taxonomy.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly occupationTitle: ActionParam.PrimitiveType<'string'>;

    readonly occupationTitleJa: ActionParam.PrimitiveType<'string'>;

    readonly skillLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wageBandMax?: ActionParam.PrimitiveType<'double'> | null;

    readonly wageBandMin?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a new ISCO-08 occupation profile within major group 5, validating the code against the official ILO taxonomy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerServiceOccupation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerServiceOccupation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a new ISCO-08 occupation profile within major group 5, validating the code against the official ILO taxonomy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"string">} occupationTitle
 * @param {ActionParam.PrimitiveType<"string">} occupationTitleJa
 * @param {ActionParam.PrimitiveType<"integer">} [skillLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [wageBandMax]
 * @param {ActionParam.PrimitiveType<"double">} [wageBandMin]
 */
export interface registerServiceOccupation extends ActionDefinition<registerServiceOccupation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerServiceOccupation';
    description: 'Create or update a new ISCO-08 occupation profile within major group 5, validating the code against the official ILO taxonomy.';
    displayName: 'Register Service Occupation';
    modifiedEntities: {
      ServiceOccupationProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerServiceOccupation.ParamsDefinition;
    rid: 'ri.action.register-service-occupation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-service-occupation';

    signatures: registerServiceOccupation.Signatures;
  };
  apiName: 'registerServiceOccupation';
  type: 'action';
  unsanitizedApiName: 'register-service-occupation';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerServiceOccupation: registerServiceOccupation = {
  apiName: 'registerServiceOccupation',
  type: 'action',
  unsanitizedApiName: 'register-service-occupation',
  osdkMetadata: $osdkMetadata,
};
