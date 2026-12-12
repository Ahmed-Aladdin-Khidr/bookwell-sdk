# StaffApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**acceptInvitation**](StaffApi.md#acceptinvitation) | **POST** /invitations/accept |  |
| [**createInvitation**](StaffApi.md#createinvitation) | **POST** /clinics/{clinicId}/invitations |  |
| [**getInvitations**](StaffApi.md#getinvitations) | **GET** /clinics/{clinicId}/invitations |  |
| [**getStaff**](StaffApi.md#getstaff) | **GET** /clinics/{clinicId}/staff |  |
| [**previewInvitation**](StaffApi.md#previewinvitation) | **POST** /invitations/preview |  |
| [**removeStaff**](StaffApi.md#removestaff) | **DELETE** /clinics/{clinicId}/staff/{accountId} |  |
| [**revokeInvitation**](StaffApi.md#revokeinvitation) | **DELETE** /clinics/{clinicId}/invitations/{invitationId} |  |



## acceptInvitation

> ClinicMembership acceptInvitation(invitationAccept)



Accept only as the verified intended email identity. Token goes in the body, never a query string. Replay cannot restore removed membership or another identity.

### Example

```ts
import {
  Configuration,
  StaffApi,
} from '@aladdin/bookwell-client';
import type { AcceptInvitationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new StaffApi(config);

  const body = {
    // InvitationAccept
    invitationAccept: ...,
  } satisfies AcceptInvitationRequest;

  try {
    const data = await api.acceptInvitation(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **invitationAccept** | [InvitationAccept](InvitationAccept.md) |  | |

### Return type

[**ClinicMembership**](ClinicMembership.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Persisted server-owned membership. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createInvitation

> InvitationCreated createInvitation(clinicId, invitationCreate)



Owner-only email-bound invitation. Returns a private token for explicit sharing; sends no email. Retries reuse requestId. Links expire after 72 hours.

### Example

```ts
import {
  Configuration,
  StaffApi,
} from '@aladdin/bookwell-client';
import type { CreateInvitationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new StaffApi(config);

  const body = {
    // number
    clinicId: 789,
    // InvitationCreate
    invitationCreate: ...,
  } satisfies CreateInvitationRequest;

  try {
    const data = await api.createInvitation(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **clinicId** | `number` |  | [Defaults to `undefined`] |
| **invitationCreate** | [InvitationCreate](InvitationCreate.md) |  | |

### Return type

[**InvitationCreated**](InvitationCreated.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Created or replayed invitation. Never log or track the token. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getInvitations

> InvitationsPage getInvitations(clinicId, limit, after)



### Example

```ts
import {
  Configuration,
  StaffApi,
} from '@aladdin/bookwell-client';
import type { GetInvitationsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new StaffApi(config);

  const body = {
    // number
    clinicId: 789,
    // number (optional)
    limit: 56,
    // string (optional)
    after: after_example,
  } satisfies GetInvitationsRequest;

  try {
    const data = await api.getInvitations(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **clinicId** | `number` |  | [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `25`] |
| **after** | `string` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**InvitationsPage**](InvitationsPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Owner-only invitation metadata, without invitation tokens. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getStaff

> StaffPage getStaff(clinicId, limit, after)



Owner-only staff listing. Patient memberships are excluded.

### Example

```ts
import {
  Configuration,
  StaffApi,
} from '@aladdin/bookwell-client';
import type { GetStaffRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new StaffApi(config);

  const body = {
    // number
    clinicId: 789,
    // number (optional)
    limit: 56,
    // number (optional)
    after: 789,
  } satisfies GetStaffRequest;

  try {
    const data = await api.getStaff(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **clinicId** | `number` |  | [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `25`] |
| **after** | `number` |  | [Optional] [Defaults to `0`] |

### Return type

[**StaffPage**](StaffPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | One page of clinic staff. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## previewInvitation

> InvitationPreview previewInvitation(invitationAccept)



Verified intended recipient can review the clinic and role before joining. No mutation.

### Example

```ts
import {
  Configuration,
  StaffApi,
} from '@aladdin/bookwell-client';
import type { PreviewInvitationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new StaffApi(config);

  const body = {
    // InvitationAccept
    invitationAccept: ...,
  } satisfies PreviewInvitationRequest;

  try {
    const data = await api.previewInvitation(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **invitationAccept** | [InvitationAccept](InvitationAccept.md) |  | |

### Return type

[**InvitationPreview**](InvitationPreview.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Verified invitation details, without other staff or patient data. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## removeStaff

> ActionResult removeStaff(clinicId, accountId)



Owner-only removal. Cannot remove an owner. Revokes accepted invitation replay.

### Example

```ts
import {
  Configuration,
  StaffApi,
} from '@aladdin/bookwell-client';
import type { RemoveStaffRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new StaffApi(config);

  const body = {
    // number
    clinicId: 789,
    // number
    accountId: 789,
  } satisfies RemoveStaffRequest;

  try {
    const data = await api.removeStaff(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **clinicId** | `number` |  | [Defaults to `undefined`] |
| **accountId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**ActionResult**](ActionResult.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Staff access removed without deleting the account or other clinics. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## revokeInvitation

> ActionResult revokeInvitation(clinicId, invitationId)



### Example

```ts
import {
  Configuration,
  StaffApi,
} from '@aladdin/bookwell-client';
import type { RevokeInvitationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new StaffApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    invitationId: invitationId_example,
  } satisfies RevokeInvitationRequest;

  try {
    const data = await api.revokeInvitation(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **clinicId** | `number` |  | [Defaults to `undefined`] |
| **invitationId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**ActionResult**](ActionResult.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Owner-only revocation, including replay protection after acceptance. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
