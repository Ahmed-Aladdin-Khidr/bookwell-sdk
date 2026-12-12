# bookwell_sdk.api.AppointmentsApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**bookAppointment**](AppointmentsApi.md#bookappointment) | **POST** /appointments |
[**cancelMyAppointment**](AppointmentsApi.md#cancelmyappointment) | **DELETE** /me/appointments/{appointmentId} |
[**getMyAppointment**](AppointmentsApi.md#getmyappointment) | **GET** /me/appointments/{appointmentId} |
[**listMyAppointments**](AppointmentsApi.md#listmyappointments) | **GET** /me/appointments |
[**requestAppointmentArrival**](AppointmentsApi.md#requestappointmentarrival) | **POST** /me/appointments/{appointmentId}/arrival |


# **bookAppointment**
> PatientAppointment bookAppointment(appointmentCreate)



A verified account books one upcoming open slot from a published clinic, with explicit consent to share its profile/contact details with that clinic team. The patient identity, clinic, clinician, public clinic contact snapshot and exact instants are derived by the server. Never submit a patient/account ID, role, status or replacement contact fields. The write atomically claims the slot, rejects overlapping active patient appointments across clinics and adds patient membership only if no membership exists, without changing staff roles. A matching patient/requestId retry returns the original appointment in its current state; changed input conflicts and a cancelled intent is never silently reopened. Booking creates scheduled status; it does not confirm physical arrival or send a booking email.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAppointmentsApi();
final AppointmentCreate appointmentCreate = ; // AppointmentCreate |

try {
    final response = api.bookAppointment(appointmentCreate);
    print(response);
} on DioException catch (e) {
    print('Exception when calling AppointmentsApi->bookAppointment: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appointmentCreate** | [**AppointmentCreate**](AppointmentCreate.md)|  |

### Return type

[**PatientAppointment**](PatientAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cancelMyAppointment**
> PatientAppointment cancelMyAppointment(appointmentId)



A patient may cancel their own scheduled or checked-in appointment, never another patient's record or an in-progress/completed consultation. Repeated cancellation is idempotent. State and ownership are rechecked inside the write. Only a still-future slot assigned to a current non-revoked practitioner can reopen; otherwise it is withdrawn. Records remain durable. Staff cancellation, arrival confirmation and handover are separate operations.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAppointmentsApi();
final String appointmentId = appointmentId_example; // String |

try {
    final response = api.cancelMyAppointment(appointmentId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling AppointmentsApi->cancelMyAppointment: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appointmentId** | **String**|  |

### Return type

[**PatientAppointment**](PatientAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getMyAppointment**
> PatientAppointment getMyAppointment(appointmentId)



Patient ownership is checked on the server; an unrelated appointment is not found. Withdrawing public discovery never erases an existing patient's private appointment.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAppointmentsApi();
final String appointmentId = appointmentId_example; // String |

try {
    final response = api.getMyAppointment(appointmentId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling AppointmentsApi->getMyAppointment: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appointmentId** | **String**|  |

### Return type

[**PatientAppointment**](PatientAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listMyAppointments**
> PatientAppointmentPage listMyAppointments(after, limit)



Only appointments owned by the verified account, including cancelled/history records. Chronological pages use startsAt/id; refresh from the first page to reconcile later state changes. Other patients, private staff contacts and internal clinic labels are excluded.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAppointmentsApi();
final String after = after_example; // String | Opaque chronological continuation from the preceding page; never a bearer token.
final int limit = 56; // int |

try {
    final response = api.listMyAppointments(after, limit);
    print(response);
} on DioException catch (e) {
    print('Exception when calling AppointmentsApi->listMyAppointments: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **after** | **String**| Opaque chronological continuation from the preceding page; never a bearer token. | [optional]
 **limit** | **int**|  | [optional] [default to 20]

### Return type

[**PatientAppointmentPage**](PatientAppointmentPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **requestAppointmentArrival**
> PatientAppointment requestAppointmentArrival(appointmentId, arrivalRequest)



Patient-only deliberate arrival request for an owned clinic appointment on its clinic-local day. This does not check the patient in: status remains scheduled until reception confirms presence. Repeating an accepted request keeps the first timestamp. Video admission is a separate flow.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAppointmentsApi();
final String appointmentId = appointmentId_example; // String |
final ArrivalRequest arrivalRequest = ; // ArrivalRequest |

try {
    final response = api.requestAppointmentArrival(appointmentId, arrivalRequest);
    print(response);
} on DioException catch (e) {
    print('Exception when calling AppointmentsApi->requestAppointmentArrival: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appointmentId** | **String**|  |
 **arrivalRequest** | [**ArrivalRequest**](ArrivalRequest.md)|  |

### Return type

[**PatientAppointment**](PatientAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
