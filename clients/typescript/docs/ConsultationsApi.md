# ConsultationsApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**completeClinicConsultation**](ConsultationsApi.md#completeclinicconsultation) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/consultation/complete |  |
| [**startClinicConsultation**](ConsultationsApi.md#startclinicconsultation) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/consultation/start |  |



## completeClinicConsultation

> StaffAppointment completeClinicConsultation(clinicId, appointmentId, consultationComplete)



Complete only an already started physical consultation; an overnight consultation can still be completed. The current assigned practitioner must be live and authorized. Clinic ownership alone and reception roles do not grant clinical transitions. Server timestamps and state are authoritative; no patient IDs, replacement clinician, diagnosis or medical notes are accepted. A clinician cannot start a second simultaneous consultation, including in another clinic. Identical retries return current state without moving completed/cancelled records backwards. Video admission is a separate feature.

### Example

```ts
import {
  Configuration,
  ConsultationsApi,
} from '@aladdin/bookwell-client';
import type { CompleteClinicConsultationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ConsultationsApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    appointmentId: appointmentId_example,
    // ConsultationComplete
    consultationComplete: ...,
  } satisfies CompleteClinicConsultationRequest;

  try {
    const data = await api.completeClinicConsultation(body);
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

[**StaffAppointment**](StaffAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current private staff appointment after the guarded transition or matching retry. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## startClinicConsultation

> StaffAppointment startClinicConsultation(clinicId, appointmentId, consultationStart)



Start only a physically checked-in appointment on its clinic-local day. The current assigned practitioner must be live and authorized. Clinic ownership alone and reception roles do not grant clinical transitions. Server timestamps and state are authoritative; no patient IDs, replacement clinician, diagnosis or medical notes are accepted. A clinician cannot start a second simultaneous consultation, including in another clinic. Identical retries return current state without moving completed/cancelled records backwards. Video admission is a separate feature.

### Example

```ts
import {
  Configuration,
  ConsultationsApi,
} from '@aladdin/bookwell-client';
import type { StartClinicConsultationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ConsultationsApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    appointmentId: appointmentId_example,
    // ConsultationStart
    consultationStart: ...,
  } satisfies StartClinicConsultationRequest;

  try {
    const data = await api.startClinicConsultation(body);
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

[**StaffAppointment**](StaffAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current private staff appointment after the guarded transition or matching retry. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
