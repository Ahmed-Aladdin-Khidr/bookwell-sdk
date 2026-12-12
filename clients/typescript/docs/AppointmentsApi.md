# AppointmentsApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**bookAppointment**](AppointmentsApi.md#bookappointment) | **POST** /appointments |  |
| [**cancelMyAppointment**](AppointmentsApi.md#cancelmyappointment) | **DELETE** /me/appointments/{appointmentId} |  |
| [**getMyAppointment**](AppointmentsApi.md#getmyappointment) | **GET** /me/appointments/{appointmentId} |  |
| [**listMyAppointments**](AppointmentsApi.md#listmyappointments) | **GET** /me/appointments |  |
| [**requestAppointmentArrival**](AppointmentsApi.md#requestappointmentarrival) | **POST** /me/appointments/{appointmentId}/arrival |  |



## bookAppointment

> PatientAppointment bookAppointment(appointmentCreate)



A verified account books one upcoming open slot from a published clinic, with explicit consent to share its profile/contact details with that clinic team. The patient identity, clinic, clinician, public clinic contact snapshot and exact instants are derived by the server. Never submit a patient/account ID, role, status or replacement contact fields. The write atomically claims the slot, rejects overlapping active patient appointments across clinics and adds patient membership only if no membership exists, without changing staff roles. A matching patient/requestId retry returns the original appointment in its current state; changed input conflicts and a cancelled intent is never silently reopened. Booking creates scheduled status; it does not confirm physical arrival or send a booking email.

### Example

```ts
import {
  Configuration,
  AppointmentsApi,
} from '@aladdin/bookwell-client';
import type { BookAppointmentRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AppointmentsApi(config);

  const body = {
    // AppointmentCreate
    appointmentCreate: ...,
  } satisfies BookAppointmentRequest;

  try {
    const data = await api.bookAppointment(body);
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
| **appointmentCreate** | [AppointmentCreate](AppointmentCreate.md) |  | |

### Return type

[**PatientAppointment**](PatientAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Created appointment or matching idempotent replay, visible only to its patient. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## cancelMyAppointment

> PatientAppointment cancelMyAppointment(appointmentId)



A patient may cancel their own scheduled or checked-in appointment, never another patient\&#39;s record or an in-progress/completed consultation. Repeated cancellation is idempotent. State and ownership are rechecked inside the write. Only a still-future slot assigned to a current non-revoked practitioner can reopen; otherwise it is withdrawn. Records remain durable. Staff cancellation, arrival confirmation and handover are separate operations.

### Example

```ts
import {
  Configuration,
  AppointmentsApi,
} from '@aladdin/bookwell-client';
import type { CancelMyAppointmentRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AppointmentsApi(config);

  const body = {
    // string
    appointmentId: appointmentId_example,
  } satisfies CancelMyAppointmentRequest;

  try {
    const data = await api.cancelMyAppointment(body);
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

[**PatientAppointment**](PatientAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Cancelled patient-owned appointment. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getMyAppointment

> PatientAppointment getMyAppointment(appointmentId)



Patient ownership is checked on the server; an unrelated appointment is not found. Withdrawing public discovery never erases an existing patient\&#39;s private appointment.

### Example

```ts
import {
  Configuration,
  AppointmentsApi,
} from '@aladdin/bookwell-client';
import type { GetMyAppointmentRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AppointmentsApi(config);

  const body = {
    // string
    appointmentId: appointmentId_example,
  } satisfies GetMyAppointmentRequest;

  try {
    const data = await api.getMyAppointment(body);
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

[**PatientAppointment**](PatientAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The patient\&#39;s appointment and deliberate public clinic contact snapshot. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listMyAppointments

> PatientAppointmentPage listMyAppointments(after, limit)



Only appointments owned by the verified account, including cancelled/history records. Chronological pages use startsAt/id; refresh from the first page to reconcile later state changes. Other patients, private staff contacts and internal clinic labels are excluded.

### Example

```ts
import {
  Configuration,
  AppointmentsApi,
} from '@aladdin/bookwell-client';
import type { ListMyAppointmentsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AppointmentsApi(config);

  const body = {
    // string | Opaque chronological continuation from the preceding page; never a bearer token. (optional)
    after: after_example,
    // number (optional)
    limit: 56,
  } satisfies ListMyAppointmentsRequest;

  try {
    const data = await api.listMyAppointments(body);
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
| **after** | `string` | Opaque chronological continuation from the preceding page; never a bearer token. | [Optional] [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `20`] |

### Return type

[**PatientAppointmentPage**](PatientAppointmentPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Bounded patient-owned appointment page. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## requestAppointmentArrival

> PatientAppointment requestAppointmentArrival(appointmentId, arrivalRequest)



Patient-only deliberate arrival request for an owned clinic appointment on its clinic-local day. This does not check the patient in: status remains scheduled until reception confirms presence. Repeating an accepted request keeps the first timestamp. Video admission is a separate flow.

### Example

```ts
import {
  Configuration,
  AppointmentsApi,
} from '@aladdin/bookwell-client';
import type { RequestAppointmentArrivalRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AppointmentsApi(config);

  const body = {
    // string
    appointmentId: appointmentId_example,
    // ArrivalRequest
    arrivalRequest: ...,
  } satisfies RequestAppointmentArrivalRequest;

  try {
    const data = await api.requestAppointmentArrival(body);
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
| **arrivalRequest** | [ArrivalRequest](ArrivalRequest.md) |  | |

### Return type

[**PatientAppointment**](PatientAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Owned appointment with first requested arrival or already confirmed check-in. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
