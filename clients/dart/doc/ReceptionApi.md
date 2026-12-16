# bookwell_sdk.api.ReceptionApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**confirmAppointmentCheckIn**](ReceptionApi.md#confirmappointmentcheckin) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/check-in |
[**decideAppointmentBooking**](ReceptionApi.md#decideappointmentbooking) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/approval |
[**getClinicAppointment**](ReceptionApi.md#getclinicappointment) | **GET** /clinics/{clinicId}/appointments/{appointmentId} |
[**getClinicAppointments**](ReceptionApi.md#getclinicappointments) | **GET** /clinics/{clinicId}/appointments |


# **confirmAppointmentCheckIn**
> StaffAppointment confirmAppointmentCheckIn(clinicId, appointmentId, checkInConfirmation)



Receptionist or owner confirms physical patient presence on the appointment's clinic-local day. A prior patient arrival request is helpful but not required. Only scheduled clinic appointments can become checked_in. Repeating check-in keeps the first timestamp. The write rechecks staff membership, patient revocation and practitioner assignment. Clients never submit patient identity, workflow status or check-in timestamps. Video admission is separate.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getReceptionApi();
final int clinicId = 789; // int |
final String appointmentId = appointmentId_example; // String |
final CheckInConfirmation checkInConfirmation = ; // CheckInConfirmation |

try {
    final response = api.confirmAppointmentCheckIn(clinicId, appointmentId, checkInConfirmation);
    print(response);
} on DioException catch (e) {
    print('Exception when calling ReceptionApi->confirmAppointmentCheckIn: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **appointmentId** | **String**|  |
 **checkInConfirmation** | [**CheckInConfirmation**](CheckInConfirmation.md)|  |

### Return type

[**StaffAppointment**](StaffAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **decideAppointmentBooking**
> StaffAppointment decideAppointmentBooking(clinicId, appointmentId, bookingApprovalDecision)



Current clinic owner or office assistant (the receptionist permission role) approves or rejects a pending patient booking request. Patient, another clinic and practitioner-only access cannot decide. Approval creates scheduled; rejection releases the slot. The first decision is retained and conflicting or stale decisions fail. Current identity, membership, clinic and appointment state are rechecked atomically. This is distinct from physical check-in and is never an AI tool or autonomous proposal action.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getReceptionApi();
final int clinicId = 789; // int |
final String appointmentId = appointmentId_example; // String |
final BookingApprovalDecision bookingApprovalDecision = ; // BookingApprovalDecision |

try {
    final response = api.decideAppointmentBooking(clinicId, appointmentId, bookingApprovalDecision);
    print(response);
} on DioException catch (e) {
    print('Exception when calling ReceptionApi->decideAppointmentBooking: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **appointmentId** | **String**|  |
 **bookingApprovalDecision** | [**BookingApprovalDecision**](BookingApprovalDecision.md)|  |

### Return type

[**StaffAppointment**](StaffAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getClinicAppointment**
> StaffAppointment getClinicAppointment(clinicId, appointmentId)



Reauthorize one private appointment when opening a notification or clinic context. Current owner/reception can read clinic appointments; other current practitioners only their assigned appointments. Patient contacts remain private and deleted patients are excluded. Recheck live membership, identity and assignment before returning the projection. Publication withdrawal/platform pause does not erase existing care access. Owning a notification or supplying its IDs never grants appointment access. Another clinic, offboarding or reassignment returns403/404. No patient data is cached on disk or sent to analytics.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getReceptionApi();
final int clinicId = 789; // int |
final String appointmentId = appointmentId_example; // String |

try {
    final response = api.getClinicAppointment(clinicId, appointmentId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling ReceptionApi->getClinicAppointment: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **appointmentId** | **String**|  |

### Return type

[**StaffAppointment**](StaffAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getClinicAppointments**
> StaffAppointmentPage getClinicAppointments(clinicId, from, until, after, limit)



Private clinic schedule: owners and receptionists see the clinic; practitioners see only their own appointments. Patients and outsiders are denied. Patient contact details must never enter public availability or queue projections. Client UTC boundaries represent a selected clinic-local day; the server bounds the interval to seven days.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getReceptionApi();
final int clinicId = 789; // int |
final int from = 789; // int |
final int until = 789; // int |
final String after = after_example; // String |
final int limit = 56; // int |

try {
    final response = api.getClinicAppointments(clinicId, from, until, after, limit);
    print(response);
} on DioException catch (e) {
    print('Exception when calling ReceptionApi->getClinicAppointments: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **from** | **int**|  |
 **until** | **int**|  |
 **after** | **String**|  | [optional]
 **limit** | **int**|  | [optional] [default to 20]

### Return type

[**StaffAppointmentPage**](StaffAppointmentPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
