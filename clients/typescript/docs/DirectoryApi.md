# DirectoryApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getClinicDirectorySettings**](DirectoryApi.md#getclinicdirectorysettings) | **GET** /clinics/{clinicId}/directory |  |
| [**getPublicClinic**](DirectoryApi.md#getpublicclinic) | **GET** /directory/{slug} |  |
| [**listPublicClinics**](DirectoryApi.md#listpublicclinics) | **GET** /directory |  |
| [**updateClinicDirectorySettings**](DirectoryApi.md#updateclinicdirectorysettings) | **PATCH** /clinics/{clinicId}/directory |  |



## getClinicDirectorySettings

> DirectorySettings getClinicDirectorySettings(clinicId)



Owner-only draft/public settings. New clinics are unpublished and have no profile.

### Example

```ts
import {
  Configuration,
  DirectoryApi,
} from '@aladdin/bookwell-client';
import type { GetClinicDirectorySettingsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new DirectoryApi(config);

  const body = {
    // number
    clinicId: 789,
  } satisfies GetClinicDirectorySettingsRequest;

  try {
    const data = await api.getClinicDirectorySettings(body);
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

### Return type

[**DirectorySettings**](DirectorySettings.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Private publication settings for the owner. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getPublicClinic

> PublicClinic getPublicClinic(slug)



An explicitly published clinic profile. Private or withdrawn clinics return404.

### Example

```ts
import {
  Configuration,
  DirectoryApi,
} from '@aladdin/bookwell-client';
import type { GetPublicClinicRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const api = new DirectoryApi();

  const body = {
    // string
    slug: slug_example,
  } satisfies GetPublicClinicRequest;

  try {
    const data = await api.getPublicClinic(body);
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
| **slug** | `string` |  | [Defaults to `undefined`] |

### Return type

[**PublicClinic**](PublicClinic.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Owner-approved public details, without staff or appointment data. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listPublicClinics

> DirectoryPage listPublicClinics(limit, after, specialty, location)



Only explicitly published clinic summaries. No staff, patient or appointment data.

### Example

```ts
import {
  Configuration,
  DirectoryApi,
} from '@aladdin/bookwell-client';
import type { ListPublicClinicsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const api = new DirectoryApi();

  const body = {
    // number (optional)
    limit: 56,
    // number (optional)
    after: 789,
    // string (optional)
    specialty: specialty_example,
    // string (optional)
    location: location_example,
  } satisfies ListPublicClinicsRequest;

  try {
    const data = await api.listPublicClinics(body);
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
| **limit** | `number` |  | [Optional] [Defaults to `12`] |
| **after** | `number` |  | [Optional] [Defaults to `0`] |
| **specialty** | `string` |  | [Optional] [Defaults to `undefined`] |
| **location** | `string` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**DirectoryPage**](DirectoryPage.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | A bounded public page; unpublished clinics are absent. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## updateClinicDirectorySettings

> DirectorySettings updateClinicDirectorySettings(clinicId, directoryUpdate)



Owner-only explicit publication or withdrawal. Publishing requires profile and confirmPublic&#x3D;true. Public contact fields are never copied from accounts. published&#x3D;false withdraws immediately and may omit profile to retain the owner\&#39;s draft. No availability or verification claims are invented.

### Example

```ts
import {
  Configuration,
  DirectoryApi,
} from '@aladdin/bookwell-client';
import type { UpdateClinicDirectorySettingsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new DirectoryApi(config);

  const body = {
    // number
    clinicId: 789,
    // DirectoryUpdate
    directoryUpdate: ...,
  } satisfies UpdateClinicDirectorySettingsRequest;

  try {
    const data = await api.updateClinicDirectorySettings(body);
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
| **directoryUpdate** | [DirectoryUpdate](DirectoryUpdate.md) |  | |

### Return type

[**DirectorySettings**](DirectorySettings.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Updated owner settings; public reads reflect the same atomic change. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
