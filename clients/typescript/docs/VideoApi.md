# VideoApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**admitVideoConsultation**](VideoApi.md#admitvideoconsultation) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/video/admit |  |
| [**endVideoConsultation**](VideoApi.md#endvideoconsultation) | **POST** /video/{sessionId}/end |  |
| [**getClinicVideoConsultation**](VideoApi.md#getclinicvideoconsultation) | **GET** /clinics/{clinicId}/appointments/{appointmentId}/video |  |
| [**getMyVideoConsultation**](VideoApi.md#getmyvideoconsultation) | **GET** /me/appointments/{appointmentId}/video |  |
| [**getVideoSession**](VideoApi.md#getvideosession) | **GET** /video/{sessionId} |  |
| [**getVideoSignals**](VideoApi.md#getvideosignals) | **GET** /video/{sessionId}/signals |  |
| [**requestVideoConsultation**](VideoApi.md#requestvideoconsultation) | **POST** /me/appointments/{appointmentId}/video |  |
| [**sendVideoSignal**](VideoApi.md#sendvideosignal) | **POST** /video/{sessionId}/signals |  |



## admitVideoConsultation

> VideoSession admitVideoConsultation(appointmentId, clinicId, videoAdmission)



Assigned active clinician deliberately admits a waiting patient. Admission rotates the signaling epoch and enforces one active consultation across clinics.

### Example

```ts
import {
  Configuration,
  VideoApi,
} from '@aladdin/bookwell-client';
import type { AdmitVideoConsultationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VideoApi(config);

  const body = {
    // string
    appointmentId: appointmentId_example,
    // number
    clinicId: 789,
    // VideoAdmission
    videoAdmission: ...,
  } satisfies AdmitVideoConsultationRequest;

  try {
    const data = await api.admitVideoConsultation(body);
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
| **appointmentId** | `string` |  | [Defaults to `undefined`] |
| **clinicId** | `number` |  | [Defaults to `undefined`] |
| **videoAdmission** | [VideoAdmission](VideoAdmission.md) |  | |

### Return type

[**VideoSession**](VideoSession.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Private current video state; never a media recording. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## endVideoConsultation

> VideoSession endVideoConsultation(sessionId, videoEnd)



Either current participant may end or withdraw the matching epoch. Remove ephemeral signaling and require clients to stop media tracks.

### Example

```ts
import {
  Configuration,
  VideoApi,
} from '@aladdin/bookwell-client';
import type { EndVideoConsultationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VideoApi(config);

  const body = {
    // string
    sessionId: sessionId_example,
    // VideoEnd
    videoEnd: ...,
  } satisfies EndVideoConsultationRequest;

  try {
    const data = await api.endVideoConsultation(body);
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
| **sessionId** | `string` |  | [Defaults to `undefined`] |
| **videoEnd** | [VideoEnd](VideoEnd.md) |  | |

### Return type

[**VideoSession**](VideoSession.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Private current video state; never a media recording. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getClinicVideoConsultation

> VideoSession getClinicVideoConsultation(appointmentId, clinicId)



Assigned active clinician only. Owners and receptionists gain no video access from administrative permissions.

### Example

```ts
import {
  Configuration,
  VideoApi,
} from '@aladdin/bookwell-client';
import type { GetClinicVideoConsultationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VideoApi(config);

  const body = {
    // string
    appointmentId: appointmentId_example,
    // number
    clinicId: 789,
  } satisfies GetClinicVideoConsultationRequest;

  try {
    const data = await api.getClinicVideoConsultation(body);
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
| **appointmentId** | `string` |  | [Defaults to `undefined`] |
| **clinicId** | `number` |  | [Defaults to `undefined`] |

### Return type

[**VideoSession**](VideoSession.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Private current video state; never a media recording. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getMyVideoConsultation

> VideoSession getMyVideoConsultation(appointmentId)



Only the current patient may inspect their scheduled video appointment request.

### Example

```ts
import {
  Configuration,
  VideoApi,
} from '@aladdin/bookwell-client';
import type { GetMyVideoConsultationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VideoApi(config);

  const body = {
    // string
    appointmentId: appointmentId_example,
  } satisfies GetMyVideoConsultationRequest;

  try {
    const data = await api.getMyVideoConsultation(body);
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
| **appointmentId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**VideoSession**](VideoSession.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Private current video state; never a media recording. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getVideoSession

> VideoSession getVideoSession(sessionId)



Current patient or assigned active clinician only; reauthorize every request and clear expired signaling.

### Example

```ts
import {
  Configuration,
  VideoApi,
} from '@aladdin/bookwell-client';
import type { GetVideoSessionRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VideoApi(config);

  const body = {
    // string
    sessionId: sessionId_example,
  } satisfies GetVideoSessionRequest;

  try {
    const data = await api.getVideoSession(body);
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
| **sessionId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**VideoSession**](VideoSession.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Private current video state; never a media recording. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getVideoSignals

> VideoSignalPage getVideoSignals(sessionId, epoch, after)



Admitted current participants only. Return only the other participant signals for this epoch; no media is recorded.

### Example

```ts
import {
  Configuration,
  VideoApi,
} from '@aladdin/bookwell-client';
import type { GetVideoSignalsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VideoApi(config);

  const body = {
    // string
    sessionId: sessionId_example,
    // string
    epoch: epoch_example,
    // number (optional)
    after: 789,
  } satisfies GetVideoSignalsRequest;

  try {
    const data = await api.getVideoSignals(body);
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
| **sessionId** | `string` |  | [Defaults to `undefined`] |
| **epoch** | `string` |  | [Defaults to `undefined`] |
| **after** | `number` |  | [Optional] [Defaults to `0`] |

### Return type

[**VideoSignalPage**](VideoSignalPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Private current video state; never a media recording. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## requestVideoConsultation

> VideoSession requestVideoConsultation(appointmentId, videoRequest)



Explicitly request the assigned clinician for a scheduled video appointment. The server enforces ownership and time eligibility; replaying a request never starts media.

### Example

```ts
import {
  Configuration,
  VideoApi,
} from '@aladdin/bookwell-client';
import type { RequestVideoConsultationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VideoApi(config);

  const body = {
    // string
    appointmentId: appointmentId_example,
    // VideoRequest
    videoRequest: ...,
  } satisfies RequestVideoConsultationRequest;

  try {
    const data = await api.requestVideoConsultation(body);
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
| **appointmentId** | `string` |  | [Defaults to `undefined`] |
| **videoRequest** | [VideoRequest](VideoRequest.md) |  | |

### Return type

[**VideoSession**](VideoSession.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Private current video state; never a media recording. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## sendVideoSignal

> VideoSignalReceipt sendVideoSignal(sessionId, videoSignalCreate)



Admitted current participants only. Validate signaling type and payload server-side, deduplicate clientId, bound session traffic and reject stale epochs. Never log SDP or ICE.

### Example

```ts
import {
  Configuration,
  VideoApi,
} from '@aladdin/bookwell-client';
import type { SendVideoSignalRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VideoApi(config);

  const body = {
    // string
    sessionId: sessionId_example,
    // VideoSignalCreate
    videoSignalCreate: ...,
  } satisfies SendVideoSignalRequest;

  try {
    const data = await api.sendVideoSignal(body);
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
| **sessionId** | `string` |  | [Defaults to `undefined`] |
| **videoSignalCreate** | [VideoSignalCreate](VideoSignalCreate.md) |  | |

### Return type

[**VideoSignalReceipt**](VideoSignalReceipt.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Private current video state; never a media recording. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
