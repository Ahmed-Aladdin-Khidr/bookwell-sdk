# OfficeAppointmentsApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**completeOfficeConsultation**](OfficeAppointmentsApi.md#completeofficeconsultation) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/consultation/complete |  |
| [**confirmOfficeAppointmentArrival**](OfficeAppointmentsApi.md#confirmofficeappointmentarrival) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/arrival |  |
| [**confirmOfficeAppointmentBooking**](OfficeAppointmentsApi.md#confirmofficeappointmentbooking) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/confirmation |  |
| [**createOfficeAppointment**](OfficeAppointmentsApi.md#createofficeappointment) | **POST** /clinics/{clinicId}/office-appointments |  |
| [**getOfficeAppointment**](OfficeAppointmentsApi.md#getofficeappointment) | **GET** /clinics/{clinicId}/office-appointments/{appointmentId} |  |
| [**listOfficeAppointments**](OfficeAppointmentsApi.md#listofficeappointments) | **GET** /clinics/{clinicId}/office-appointments |  |
| [**rejectOfficeAppointmentBooking**](OfficeAppointmentsApi.md#rejectofficeappointmentbooking) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/rejection |  |
| [**startOfficeConsultation**](OfficeAppointmentsApi.md#startofficeconsultation) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/consultation/start |  |



## completeOfficeConsultation

> OfficeAppointment completeOfficeConsultation(clinicId, appointmentId, consultationComplete)



Current assigned practitioner only; retain the first completion record.

### Example

```ts
import {
  Configuration,
  OfficeAppointmentsApi,
} from '@aladdin/bookwell-client';
import type { CompleteOfficeConsultationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OfficeAppointmentsApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    appointmentId: appointmentId_example,
    // ConsultationComplete
    consultationComplete: ...,
  } satisfies CompleteOfficeConsultationRequest;

  try {
    const data = await api.completeOfficeConsultation(body);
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
| **appointmentId** | `string` |  | [Defaults to `undefined`] |
| **consultationComplete** | [ConsultationComplete](ConsultationComplete.md) |  | |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current authorized result. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## confirmOfficeAppointmentArrival

> OfficeAppointment confirmOfficeAppointmentArrival(clinicId, appointmentId, checkInConfirmation)



Owner/office assistant matches the supplied phone and confirms physical presence. No patient login or phone OTP is required at reception. Repeats retain the first timestamp.

### Example

```ts
import {
  Configuration,
  OfficeAppointmentsApi,
} from '@aladdin/bookwell-client';
import type { ConfirmOfficeAppointmentArrivalRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OfficeAppointmentsApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    appointmentId: appointmentId_example,
    // CheckInConfirmation
    checkInConfirmation: ...,
  } satisfies ConfirmOfficeAppointmentArrivalRequest;

  try {
    const data = await api.confirmOfficeAppointmentArrival(body);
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
| **appointmentId** | `string` |  | [Defaults to `undefined`] |
| **checkInConfirmation** | [CheckInConfirmation](CheckInConfirmation.md) |  | |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current authorized result. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## confirmOfficeAppointmentBooking

> OfficeAppointment confirmOfficeAppointmentBooking(clinicId, appointmentId, bookingConfirmation)



Owner/office assistant confirms a manual reservation without asserting arrival.

### Example

```ts
import {
  Configuration,
  OfficeAppointmentsApi,
} from '@aladdin/bookwell-client';
import type { ConfirmOfficeAppointmentBookingRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OfficeAppointmentsApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    appointmentId: appointmentId_example,
    // BookingConfirmation
    bookingConfirmation: ...,
  } satisfies ConfirmOfficeAppointmentBookingRequest;

  try {
    const data = await api.confirmOfficeAppointmentBooking(body);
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
| **appointmentId** | `string` |  | [Defaults to `undefined`] |
| **bookingConfirmation** | [BookingConfirmation](BookingConfirmation.md) |  | |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current authorized result. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createOfficeAppointment

> OfficeAppointment createOfficeAppointment(clinicId, officeAppointmentCreate)



Current owner/office assistant reserves an existing clinic slot. Explicit same-clinic unarrived replacement is atomic and retains the original cancelled record. Physical presence can be confirmed in this command; no fake authentication account is created.

### Example

```ts
import {
  Configuration,
  OfficeAppointmentsApi,
} from '@aladdin/bookwell-client';
import type { CreateOfficeAppointmentRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OfficeAppointmentsApi(config);

  const body = {
    // number
    clinicId: 789,
    // OfficeAppointmentCreate
    officeAppointmentCreate: ...,
  } satisfies CreateOfficeAppointmentRequest;

  try {
    const data = await api.createOfficeAppointment(body);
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
| **officeAppointmentCreate** | [OfficeAppointmentCreate](OfficeAppointmentCreate.md) |  | |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current authorized result. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getOfficeAppointment

> OfficeAppointment getOfficeAppointment(clinicId, appointmentId)



Reauthorize current clinic access; owner/office staff or the assigned practitioner only.

### Example

```ts
import {
  Configuration,
  OfficeAppointmentsApi,
} from '@aladdin/bookwell-client';
import type { GetOfficeAppointmentRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OfficeAppointmentsApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    appointmentId: appointmentId_example,
  } satisfies GetOfficeAppointmentRequest;

  try {
    const data = await api.getOfficeAppointment(body);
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
| **appointmentId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current authorized result. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listOfficeAppointments

> OfficeAppointmentPage listOfficeAppointments(clinicId, from, until, after, limit)



Current owner/office staff or assigned practitioner only; current-day default, optional bounded seven-day range.

### Example

```ts
import {
  Configuration,
  OfficeAppointmentsApi,
} from '@aladdin/bookwell-client';
import type { ListOfficeAppointmentsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OfficeAppointmentsApi(config);

  const body = {
    // number
    clinicId: 789,
    // number (optional)
    from: 789,
    // number (optional)
    until: 789,
    // string (optional)
    after: after_example,
    // number (optional)
    limit: 789,
  } satisfies ListOfficeAppointmentsRequest;

  try {
    const data = await api.listOfficeAppointments(body);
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
| **from** | `number` |  | [Optional] [Defaults to `undefined`] |
| **until** | `number` |  | [Optional] [Defaults to `undefined`] |
| **after** | `string` |  | [Optional] [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**OfficeAppointmentPage**](OfficeAppointmentPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current authorized result. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## rejectOfficeAppointmentBooking

> OfficeAppointment rejectOfficeAppointmentBooking(clinicId, appointmentId, clinicBookingRejection)



Owner/office assistant cancels a manual reservation or waiting visit, retains its contact/history and releases the slot. In-progress care cannot be reassigned.

### Example

```ts
import {
  Configuration,
  OfficeAppointmentsApi,
} from '@aladdin/bookwell-client';
import type { RejectOfficeAppointmentBookingRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OfficeAppointmentsApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    appointmentId: appointmentId_example,
    // ClinicBookingRejection
    clinicBookingRejection: ...,
  } satisfies RejectOfficeAppointmentBookingRequest;

  try {
    const data = await api.rejectOfficeAppointmentBooking(body);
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
| **appointmentId** | `string` |  | [Defaults to `undefined`] |
| **clinicBookingRejection** | [ClinicBookingRejection](ClinicBookingRejection.md) |  | |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current authorized result. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## startOfficeConsultation

> OfficeAppointment startOfficeConsultation(clinicId, appointmentId, consultationStart)



Current assigned practitioner only, for a confirmed-present clinic visit. Ownership or receptionist role alone does not grant clinical control. Enforce one consultation across registered and office patients.

### Example

```ts
import {
  Configuration,
  OfficeAppointmentsApi,
} from '@aladdin/bookwell-client';
import type { StartOfficeConsultationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new OfficeAppointmentsApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    appointmentId: appointmentId_example,
    // ConsultationStart
    consultationStart: ...,
  } satisfies StartOfficeConsultationRequest;

  try {
    const data = await api.startOfficeConsultation(body);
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
| **appointmentId** | `string` |  | [Defaults to `undefined`] |
| **consultationStart** | [ConsultationStart](ConsultationStart.md) |  | |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current authorized result. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
