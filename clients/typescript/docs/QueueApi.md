# QueueApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getMyAppointmentQueue**](QueueApi.md#getmyappointmentqueue) | **GET** /me/appointments/{appointmentId}/queue |  |
| [**getPublicClinicQueue**](QueueApi.md#getpublicclinicqueue) | **GET** /directory/{slug}/queue |  |



## getMyAppointmentQueue

> MyAppointmentQueue getMyAppointmentQueue(appointmentId)



Live-verified patient ownership is required. Existing care remains available after publication withdrawal or platform pause. A position exists only while physically checked-in today for a current practitioner. Order is first check-in timestamp then appointment ID within this clinician\&#39;s clinic-local-day queue; it does not promise an appointment time or expose anyone else\&#39;s identity.

### Example

```ts
import {
  Configuration,
  QueueApi,
} from '@aladdin/bookwell-client';
import type { GetMyAppointmentQueueRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new QueueApi(config);

  const body = {
    // string
    appointmentId: appointmentId_example,
  } satisfies GetMyAppointmentQueueRequest;

  try {
    const data = await api.getMyAppointmentQueue(body);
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

[**MyAppointmentQueue**](MyAppointmentQueue.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Own current appointment state and clinician queue position, without other patients. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getPublicClinicQueue

> ClinicQueue getPublicClinicQueue(slug)



Current clinic-local-day physical waiting/in-consultation totals for an active owner-published clinic. No patient names, identifiers, contact details, booking lists or individual tickets are exposed. Withdrawn/platform-paused clinics return404. No Firebase guest session is created.

### Example

```ts
import {
  Configuration,
  QueueApi,
} from '@aladdin/bookwell-client';
import type { GetPublicClinicQueueRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const api = new QueueApi();

  const body = {
    // string
    slug: slug_example,
  } satisfies GetPublicClinicQueueRequest;

  try {
    const data = await api.getPublicClinicQueue(body);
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

[**ClinicQueue**](ClinicQueue.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Clinic-wide operational totals, not a promised waiting time. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
