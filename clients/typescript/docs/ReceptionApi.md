# ReceptionApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**confirmAppointmentCheckIn**](ReceptionApi.md#confirmappointmentcheckin) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/check-in |  |
| [**decideAppointmentBooking**](ReceptionApi.md#decideappointmentbooking) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/approval |  |
| [**getClinicAppointment**](ReceptionApi.md#getclinicappointment) | **GET** /clinics/{clinicId}/appointments/{appointmentId} |  |
| [**getClinicAppointments**](ReceptionApi.md#getclinicappointments) | **GET** /clinics/{clinicId}/appointments |  |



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


## decideAppointmentBooking

> StaffAppointment decideAppointmentBooking(clinicId, appointmentId, bookingApprovalDecision)



Current clinic owner or office assistant (the receptionist permission role) approves or rejects a pending patient booking request. Patient, another clinic and practitioner-only access cannot decide. Approval creates scheduled; rejection releases the slot. The first decision is retained and conflicting or stale decisions fail. Current identity, membership, clinic and appointment state are rechecked atomically. This is distinct from physical check-in and is never an AI tool or autonomous proposal action.

### Example

```ts
import {
  Configuration,
  ReceptionApi,
} from '@aladdin/bookwell-client';
import type { DecideAppointmentBookingRequest } from '@aladdin/bookwell-client';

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
    // BookingApprovalDecision
    bookingApprovalDecision: ...,
  } satisfies DecideAppointmentBookingRequest;

  try {
    const data = await api.decideAppointmentBooking(body);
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
| **bookingApprovalDecision** | [BookingApprovalDecision](BookingApprovalDecision.md) |  | |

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
| **200** | Current staff-authorized appointment after the first retained decision or safe replay. |  -  |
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
