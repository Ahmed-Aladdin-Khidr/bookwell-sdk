# ReceptionApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**confirmAppointmentCheckIn**](ReceptionApi.md#confirmappointmentcheckin) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/check-in |  |
| [**confirmClinicAppointmentBooking**](ReceptionApi.md#confirmclinicappointmentbooking) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/confirmation |  |
| [**getClinicAppointment**](ReceptionApi.md#getclinicappointment) | **GET** /clinics/{clinicId}/appointments/{appointmentId} |  |
| [**getClinicAppointments**](ReceptionApi.md#getclinicappointments) | **GET** /clinics/{clinicId}/appointments |  |
| [**getClinicQueueSettings**](ReceptionApi.md#getclinicqueuesettings) | **GET** /clinics/{clinicId}/queue/settings |  |
| [**lookupClinicBookingsByPhone**](ReceptionApi.md#lookupclinicbookingsbyphone) | **POST** /clinics/{clinicId}/appointments/lookup |  |
| [**moveClinicQueueNext**](ReceptionApi.md#moveclinicqueuenext) | **POST** /clinics/{clinicId}/queue/next |  |
| [**rejectClinicAppointmentBooking**](ReceptionApi.md#rejectclinicappointmentbooking) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/rejection |  |
| [**updateClinicQueueSettings**](ReceptionApi.md#updateclinicqueuesettings) | **PATCH** /clinics/{clinicId}/queue/settings |  |



## confirmAppointmentCheckIn

> StaffAppointment confirmAppointmentCheckIn(clinicId, appointmentId, checkInConfirmation)



Receptionist or owner confirms physical patient presence on the appointment\&#39;s clinic-local day. A prior patient arrival request is helpful but not required. Only scheduled clinic appointments can become checked_in. Repeating check-in keeps the first timestamp. The write rechecks staff membership, patient revocation and practitioner assignment. Clients never submit patient identity, workflow status or check-in timestamps. Video admission is separate.

### Example

```ts
import {
  Configuration,
  ReceptionApi,
} from '@aladdin/bookwell-client';
import type { ConfirmAppointmentCheckInRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ReceptionApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    appointmentId: appointmentId_example,
    // CheckInConfirmation
    checkInConfirmation: ...,
  } satisfies ConfirmAppointmentCheckInRequest;

  try {
    const data = await api.confirmAppointmentCheckIn(body);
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

[**StaffAppointment**](StaffAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Staff-authorized appointment with confirmed arrival and retained history. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## confirmClinicAppointmentBooking

> StaffAppointment confirmClinicAppointmentBooking(clinicId, appointmentId, bookingConfirmation)



Current owner or office assistant (receptionist role) confirms a reservation in advance. No physical arrival or autonomous AI write.

### Example

```ts
import {
  Configuration,
  ReceptionApi,
} from '@aladdin/bookwell-client';
import type { ConfirmClinicAppointmentBookingRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ReceptionApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    appointmentId: appointmentId_example,
    // BookingConfirmation
    bookingConfirmation: ...,
  } satisfies ConfirmClinicAppointmentBookingRequest;

  try {
    const data = await api.confirmClinicAppointmentBooking(body);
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

[**StaffAppointment**](StaffAppointment.md)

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


## getClinicAppointment

> StaffAppointment getClinicAppointment(clinicId, appointmentId)



Reauthorize one private appointment when opening a notification or clinic context. Current owner/reception can read clinic appointments; other current practitioners only their assigned appointments. Patient contacts remain private and deleted patients are excluded. Recheck live membership, identity and assignment before returning the projection. Publication withdrawal/platform pause does not erase existing care access. Owning a notification or supplying its IDs never grants appointment access. Another clinic, offboarding or reassignment returns403/404. No patient data is cached on disk or sent to analytics.

### Example

```ts
import {
  Configuration,
  ReceptionApi,
} from '@aladdin/bookwell-client';
import type { GetClinicAppointmentRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ReceptionApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    appointmentId: appointmentId_example,
  } satisfies GetClinicAppointmentRequest;

  try {
    const data = await api.getClinicAppointment(body);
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

[**StaffAppointment**](StaffAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current authorized staff appointment, contact and clinical capability projection. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getClinicAppointments

> StaffAppointmentPage getClinicAppointments(clinicId, from, until, after, limit)



Private clinic schedule: owners and receptionists see the clinic; practitioners see only their own appointments. Patients and outsiders are denied. Patient contact details must never enter public availability or queue projections. Client UTC boundaries represent a selected clinic-local day; the server bounds the interval to seven days.

### Example

```ts
import {
  Configuration,
  ReceptionApi,
} from '@aladdin/bookwell-client';
import type { GetClinicAppointmentsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ReceptionApi(config);

  const body = {
    // number
    clinicId: 789,
    // number
    from: 789,
    // number
    until: 789,
    // string (optional)
    after: after_example,
    // number (optional)
    limit: 56,
  } satisfies GetClinicAppointmentsRequest;

  try {
    const data = await api.getClinicAppointments(body);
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
| **from** | `number` |  | [Defaults to `undefined`] |
| **until** | `number` |  | [Defaults to `undefined`] |
| **after** | `string` |  | [Optional] [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `20`] |

### Return type

[**StaffAppointmentPage**](StaffAppointmentPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Authorized staff-only appointments and minimum consented patient contact details. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getClinicQueueSettings

> ClinicQueueSettings getClinicQueueSettings(clinicId)



Current clinic staff may view policy. Only owner may change it.

### Example

```ts
import {
  Configuration,
  ReceptionApi,
} from '@aladdin/bookwell-client';
import type { GetClinicQueueSettingsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ReceptionApi(config);

  const body = {
    // number
    clinicId: 789,
  } satisfies GetClinicQueueSettingsRequest;

  try {
    const data = await api.getClinicQueueSettings(body);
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

[**ClinicQueueSettings**](ClinicQueueSettings.md)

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


## lookupClinicBookingsByPhone

> ClinicBookingLookup lookupClinicBookingsByPhone(clinicId, bookingPhoneLookup)



Current owner/office assistant only, exact clinic-scoped contact. No cross-clinic or public phone lookup.

### Example

```ts
import {
  Configuration,
  ReceptionApi,
} from '@aladdin/bookwell-client';
import type { LookupClinicBookingsByPhoneRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ReceptionApi(config);

  const body = {
    // number
    clinicId: 789,
    // BookingPhoneLookup
    bookingPhoneLookup: ...,
  } satisfies LookupClinicBookingsByPhoneRequest;

  try {
    const data = await api.lookupClinicBookingsByPhone(body);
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
| **bookingPhoneLookup** | [BookingPhoneLookup](BookingPhoneLookup.md) |  | |

### Return type

[**ClinicBookingLookup**](ClinicBookingLookup.md)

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


## moveClinicQueueNext

> StaffClinicQueue moveClinicQueueNext(clinicId, clinicQueueMoveNext)



Current owner/office assistant chooses a confirmed-present waiting patient under managed policy. Never mark an absent person present or interrupt a consultation.

### Example

```ts
import {
  Configuration,
  ReceptionApi,
} from '@aladdin/bookwell-client';
import type { MoveClinicQueueNextRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ReceptionApi(config);

  const body = {
    // number
    clinicId: 789,
    // ClinicQueueMoveNext
    clinicQueueMoveNext: ...,
  } satisfies MoveClinicQueueNextRequest;

  try {
    const data = await api.moveClinicQueueNext(body);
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
| **clinicQueueMoveNext** | [ClinicQueueMoveNext](ClinicQueueMoveNext.md) |  | |

### Return type

[**StaffClinicQueue**](StaffClinicQueue.md)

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


## rejectClinicAppointmentBooking

> StaffAppointment rejectClinicAppointmentBooking(clinicId, appointmentId, clinicBookingRejection)



Current owner/office assistant rejects an unarrived booking, releases its slot and retains its record for phone follow-up. No automatic call.

### Example

```ts
import {
  Configuration,
  ReceptionApi,
} from '@aladdin/bookwell-client';
import type { RejectClinicAppointmentBookingRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ReceptionApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    appointmentId: appointmentId_example,
    // ClinicBookingRejection
    clinicBookingRejection: ...,
  } satisfies RejectClinicAppointmentBookingRequest;

  try {
    const data = await api.rejectClinicAppointmentBooking(body);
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

[**StaffAppointment**](StaffAppointment.md)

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


## updateClinicQueueSettings

> ClinicQueueSettings updateClinicQueueSettings(clinicId, clinicQueueUpdate)



Owner-only policy update with stale-state protection; no other clinic or in-progress consultation changes.

### Example

```ts
import {
  Configuration,
  ReceptionApi,
} from '@aladdin/bookwell-client';
import type { UpdateClinicQueueSettingsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ReceptionApi(config);

  const body = {
    // number
    clinicId: 789,
    // ClinicQueueUpdate
    clinicQueueUpdate: ...,
  } satisfies UpdateClinicQueueSettingsRequest;

  try {
    const data = await api.updateClinicQueueSettings(body);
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
| **clinicQueueUpdate** | [ClinicQueueUpdate](ClinicQueueUpdate.md) |  | |

### Return type

[**ClinicQueueSettings**](ClinicQueueSettings.md)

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
