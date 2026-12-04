/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateSecretRequest } from '../models/CreateSecretRequest';
import type { GeneratedSecret } from '../models/GeneratedSecret';
import type { GenerateSecretRequest } from '../models/GenerateSecretRequest';
import type { ReplaceSecretValueRequest } from '../models/ReplaceSecretValueRequest';
import type { Secret } from '../models/Secret';
import type { SecretStatus } from '../models/SecretStatus';
import type { CancelablePromise } from 'core-fe-lib/openapi/core/core/CancelablePromise';
import { OpenAPI } from 'core-fe-lib/openapi/core/core/OpenAPI';
import { request as __request } from 'core-fe-lib/openapi/core/core/request';
export class DefaultService {
    /**
     * List secrets. SUPER_ADMIN sees all tenants; ADMIN sees only their own tenant. Supports filtering by status and connector_type.
     * @param status Filter by status (active, revoked)
     * @param connectorType Filter by connector type
     * @param tenantId Filter by tenant ID (SUPER_ADMIN only)
     * @param page
     * @param pageSize
     * @returns Secret List of secrets
     * @throws ApiError
     */
    public static listSecrets(
        status?: SecretStatus,
        connectorType?: string,
        tenantId?: string,
        page: number = 1,
        pageSize: number = 50,
    ): CancelablePromise<Array<Secret>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/admin-api/v1/secret/secrets',
            query: {
                'status': status,
                'connector_type': connectorType,
                'tenant_id': tenantId,
                'page': page,
                'page_size': pageSize,
            },
            errors: {
                401: `Unauthorized`,
                403: `Forbidden`,
                500: `Internal server error`,
            },
        });
    }
    /**
     * Create a tenant-scoped secret. The plaintext value is
     * encrypted (AES-256-GCM) before persistence and never echoed
     * back. Requires ADMIN / CUSTOMER_ADMIN / SUPER_ADMIN.
     *
     * @param requestBody
     * @returns Secret Secret created
     * @throws ApiError
     */
    public static createSecret(
        requestBody: CreateSecretRequest,
    ): CancelablePromise<Secret> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/admin-api/v1/secret/secrets',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Invalid request`,
                401: `Unauthorized`,
                403: `Forbidden`,
                409: `A secret with this name already exists for the tenant`,
                500: `Internal server error`,
            },
        });
    }
    /**
     * Mint a new secret with a strong random value generated server-side
     * (crypto/rand, hex-encoded). The plaintext is returned exactly once
     * in the response so the caller can copy it; it is never recoverable
     * afterwards.
     *
     * Use this instead of the regular POST /secrets when the caller does
     * not have a pre-existing value (e.g. webhook HMAC keys, internal
     * signing keys). Use the regular POST when integrating with a third
     * party that already issued you a token.
     *
     * Requires ADMIN / CUSTOMER_ADMIN / SUPER_ADMIN.
     *
     * @param requestBody
     * @returns GeneratedSecret Secret generated and stored. Capture `value` now — it will not be shown again.
     * @throws ApiError
     */
    public static generateSecret(
        requestBody: GenerateSecretRequest,
    ): CancelablePromise<GeneratedSecret> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/admin-api/v1/secret/secrets/generate',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Invalid request`,
                401: `Unauthorized`,
                403: `Forbidden`,
                409: `A secret with this name already exists for the tenant`,
                500: `Internal server error`,
            },
        });
    }
    /**
     * Hard-delete a secret (any status). Requires ADMIN or above.
     * @param id Secret ID
     * @returns void
     * @throws ApiError
     */
    public static deleteSecret(
        id: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/admin-api/v1/secret/secrets/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `Unauthorized`,
                403: `Forbidden`,
                404: `Not found`,
                500: `Internal server error`,
            },
        });
    }
    /**
     * Revoke a secret so it can no longer be used by connectors. Requires ADMIN or above.
     * @param id Secret ID
     * @returns Secret Secret revoked
     * @throws ApiError
     */
    public static revokeSecret(
        id: string,
    ): CancelablePromise<Secret> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/admin-api/v1/secret/secrets/{id}/revoke',
            path: {
                'id': id,
            },
            errors: {
                401: `Unauthorized`,
                403: `Forbidden`,
                404: `Not found`,
                500: `Internal server error`,
            },
        });
    }
    /**
     * Give an active secret a new value. The old value is revoked and the new
     * one stored under the same name, connector type and description in one
     * transaction, so whatever looks the secret up by name finds the old value
     * or the new one, never neither. The secret gets a new id.
     *
     * Only a secret of the caller's own organization; a platform secret
     * takes a SUPER_ADMIN. Requires ADMIN or above.
     *
     * @param id Secret ID
     * @param requestBody
     * @returns Secret The new active secret
     * @throws ApiError
     */
    public static replaceSecretValue(
        id: string,
        requestBody: ReplaceSecretValueRequest,
    ): CancelablePromise<Secret> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/admin-api/v1/secret/secrets/{id}/value',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `The value is empty`,
                401: `Unauthorized`,
                403: `Forbidden`,
                404: `Not found in the caller's organization`,
                409: `The secret is no longer active, or was replaced meanwhile`,
                500: `Internal server error`,
            },
        });
    }
}
