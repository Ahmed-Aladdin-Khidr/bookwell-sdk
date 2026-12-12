# PlatformApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getPlatformAccess**](PlatformApi.md#getplatformaccess) | **GET** /platform/access |  |
| [**getPlatformAudit**](PlatformApi.md#getplatformaudit) | **GET** /platform/audit |  |
| [**getPlatformClinics**](PlatformApi.md#getplatformclinics) | **GET** /platform/clinics |  |
| [**getPlatformOverview**](PlatformApi.md#getplatformoverview) | **GET** /platform/overview |  |
| [**updatePlatformClinicModeration**](PlatformApi.md#updateplatformclinicmoderation) | **PATCH** /platform/clinics/{clinicId}/moderation |  |



## getPlatformAccess

> PlatformAccess getPlatformAccess()



Platform permission is granted only by a server-configured allowlist of live verified Firebase UIDs. Clinic ownership, email addresses and client claims do not grant this permission. Missing or revoked permission returns 403, never platform data.

### Example

```ts
import {
  Configuration,
  PlatformApi,
} from '@aladdin/bookwell-client';
import type { GetPlatformAccessRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PlatformApi(config);

  try {
    const data = await api.getPlatformAccess();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**PlatformAccess**](PlatformAccess.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current verified platform administrator. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getPlatformAudit

> PlatformAuditPage getPlatformAudit(limit, after)



Private append-only moderation history, ascending by audit ID. Actor keys are server-generated pseudonyms; Firebase UIDs, emails, tokens and raw request data are never returned.

### Example

```ts
import {
  Configuration,
  PlatformApi,
} from '@aladdin/bookwell-client';
import type { GetPlatformAuditRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PlatformApi(config);

  const body = {
    // number (optional)
    limit: 56,
    // number (optional)
    after: 789,
  } satisfies GetPlatformAuditRequest;

  try {
    const data = await api.getPlatformAudit(body);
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
| **limit** | `number` |  | [Optional] [Defaults to `25`] |
| **after** | `number` |  | [Optional] [Defaults to `0`] |

### Return type

[**PlatformAuditPage**](PlatformAuditPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Bounded moderation audit history. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getPlatformClinics

> PlatformClinicPage getPlatformClinics(limit, after)



### Example

```ts
import {
  Configuration,
  PlatformApi,
} from '@aladdin/bookwell-client';
import type { GetPlatformClinicsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PlatformApi(config);

  const body = {
    // number (optional)
    limit: 56,
    // number (optional)
    after: 789,
  } satisfies GetPlatformClinicsRequest;

  try {
    const data = await api.getPlatformClinics(body);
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
| **limit** | `number` |  | [Optional] [Defaults to `25`] |
| **after** | `number` |  | [Optional] [Defaults to `0`] |

### Return type

[**PlatformClinicPage**](PlatformClinicPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Private bounded clinic listing without patient or staff contacts. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getPlatformOverview

> PlatformOverview getPlatformOverview()



Aggregate operational counts only. No patient contacts, clinical records or provider credentials.

### Example

```ts
import {
  Configuration,
  PlatformApi,
} from '@aladdin/bookwell-client';
import type { GetPlatformOverviewRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PlatformApi(config);

  try {
    const data = await api.getPlatformOverview();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**PlatformOverview**](PlatformOverview.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current aggregate counts; failures never masquerade as zero counts. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updatePlatformClinicModeration

> PlatformClinic updatePlatformClinicModeration(clinicId, platformModerationUpdate)



Atomically change directory and new-booking eligibility with an audit entry. Pausing hides public directory/availability and prevents new bookings; existing appointment access, cancellation and clinic care continue. Clinic owners cannot override a platform pause. Version mismatch returns 409. An identical requestId replay returns the original result; reusing it with different input returns 409. No arbitrary text or client actor identity is accepted.

### Example

```ts
import {
  Configuration,
  PlatformApi,
} from '@aladdin/bookwell-client';
import type { UpdatePlatformClinicModerationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PlatformApi(config);

  const body = {
    // number
    clinicId: 789,
    // PlatformModerationUpdate
    platformModerationUpdate: ...,
  } satisfies UpdatePlatformClinicModerationRequest;

  try {
    const data = await api.updatePlatformClinicModeration(body);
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
| **platformModerationUpdate** | [PlatformModerationUpdate](PlatformModerationUpdate.md) |  | |

### Return type

[**PlatformClinic**](PlatformClinic.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Committed moderation state. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
