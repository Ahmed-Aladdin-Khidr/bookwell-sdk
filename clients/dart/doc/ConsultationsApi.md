# bookwell_sdk.api.ConsultationsApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**completeClinicConsultation**](ConsultationsApi.md#completeclinicconsultation) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/consultation/complete |
[**startClinicConsultation**](ConsultationsApi.md#startclinicconsultation) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/consultation/start |


# **completeClinicConsultation**
> StaffAppointment completeClinicConsultation(clinicId, appointmentId, consultationComplete)



Complete only an already started physical consultation; an overnight consultation can still be completed. The current assigned practitioner must be live and authorized. Clinic ownership alone and reception roles do not grant clinical transitions. Server timestamps and state are authoritative; no patient IDs, replacement clinician, diagnosis or medical notes are accepted. A clinician cannot start a second simultaneous consultation, including in another clinic. Identical retries return current state without moving completed/cancelled records backwards. Video admission is a separate feature.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getConsultationsApi();
final int clinicId = 789; // int |
final String appointmentId = appointmentId_example; // String |
final ConsultationComplete consultationComplete = ; // ConsultationComplete |

try {
    final response = api.completeClinicConsultation(clinicId, appointmentId, consultationComplete);
    print(response);
} on DioException catch (e) {
    print('Exception when calling ConsultationsApi->completeClinicConsultation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **appointmentId** | **String**|  |
 **consultationComplete** | [**ConsultationComplete**](ConsultationComplete.md)|  |

### Return type

[**StaffAppointment**](StaffAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **startClinicConsultation**
> StaffAppointment startClinicConsultation(clinicId, appointmentId, consultationStart)



Start only a physically checked-in appointment on its clinic-local day. The current assigned practitioner must be live and authorized. Clinic ownership alone and reception roles do not grant clinical transitions. Server timestamps and state are authoritative; no patient IDs, replacement clinician, diagnosis or medical notes are accepted. A clinician cannot start a second simultaneous consultation, including in another clinic. Identical retries return current state without moving completed/cancelled records backwards. Video admission is a separate feature.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getConsultationsApi();
final int clinicId = 789; // int |
final String appointmentId = appointmentId_example; // String |
final ConsultationStart consultationStart = ; // ConsultationStart |

try {
    final response = api.startClinicConsultation(clinicId, appointmentId, consultationStart);
    print(response);
} on DioException catch (e) {
    print('Exception when calling ConsultationsApi->startClinicConsultation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **appointmentId** | **String**|  |
 **consultationStart** | [**ConsultationStart**](ConsultationStart.md)|  |

### Return type

[**StaffAppointment**](StaffAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
