# bookwell_sdk.api.ReceptionApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**confirmAppointmentCheckIn**](ReceptionApi.md#confirmappointmentcheckin) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/check-in |
[**confirmClinicAppointmentBooking**](ReceptionApi.md#confirmclinicappointmentbooking) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/confirmation |
[**getClinicAppointment**](ReceptionApi.md#getclinicappointment) | **GET** /clinics/{clinicId}/appointments/{appointmentId} |
[**getClinicAppointments**](ReceptionApi.md#getclinicappointments) | **GET** /clinics/{clinicId}/appointments |
[**getClinicQueueSettings**](ReceptionApi.md#getclinicqueuesettings) | **GET** /clinics/{clinicId}/queue/settings |
[**lookupClinicBookingsByPhone**](ReceptionApi.md#lookupclinicbookingsbyphone) | **POST** /clinics/{clinicId}/appointments/lookup |
[**moveClinicQueueNext**](ReceptionApi.md#moveclinicqueuenext) | **POST** /clinics/{clinicId}/queue/next |
[**rejectClinicAppointmentBooking**](ReceptionApi.md#rejectclinicappointmentbooking) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/rejection |
[**updateClinicQueueSettings**](ReceptionApi.md#updateclinicqueuesettings) | **PATCH** /clinics/{clinicId}/queue/settings |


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

# **confirmClinicAppointmentBooking**
> StaffAppointment confirmClinicAppointmentBooking(clinicId, appointmentId, bookingConfirmation)



Current owner or office assistant (receptionist role) confirms a reservation in advance. No physical arrival or autonomous AI write.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getReceptionApi();
final int clinicId = 789; // int |
final String appointmentId = appointmentId_example; // String |
final BookingConfirmation bookingConfirmation = ; // BookingConfirmation |

try {
    final response = api.confirmClinicAppointmentBooking(clinicId, appointmentId, bookingConfirmation);
    print(response);
} on DioException catch (e) {
    print('Exception when calling ReceptionApi->confirmClinicAppointmentBooking: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **appointmentId** | **String**|  |
 **bookingConfirmation** | [**BookingConfirmation**](BookingConfirmation.md)|  |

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

# **getClinicQueueSettings**
> ClinicQueueSettings getClinicQueueSettings(clinicId)



Current clinic staff may view policy. Only owner may change it.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getReceptionApi();
final int clinicId = 789; // int |

try {
    final response = api.getClinicQueueSettings(clinicId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling ReceptionApi->getClinicQueueSettings: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |

### Return type

[**ClinicQueueSettings**](ClinicQueueSettings.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **lookupClinicBookingsByPhone**
> ClinicBookingLookup lookupClinicBookingsByPhone(clinicId, bookingPhoneLookup)



Current owner/office assistant only, exact clinic-scoped contact. No cross-clinic or public phone lookup.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getReceptionApi();
final int clinicId = 789; // int |
final BookingPhoneLookup bookingPhoneLookup = ; // BookingPhoneLookup |

try {
    final response = api.lookupClinicBookingsByPhone(clinicId, bookingPhoneLookup);
    print(response);
} on DioException catch (e) {
    print('Exception when calling ReceptionApi->lookupClinicBookingsByPhone: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **bookingPhoneLookup** | [**BookingPhoneLookup**](BookingPhoneLookup.md)|  |

### Return type

[**ClinicBookingLookup**](ClinicBookingLookup.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **moveClinicQueueNext**
> StaffClinicQueue moveClinicQueueNext(clinicId, clinicQueueMoveNext)



Current owner/office assistant chooses a confirmed-present waiting patient under managed policy. Never mark an absent person present or interrupt a consultation.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getReceptionApi();
final int clinicId = 789; // int |
final ClinicQueueMoveNext clinicQueueMoveNext = ; // ClinicQueueMoveNext |

try {
    final response = api.moveClinicQueueNext(clinicId, clinicQueueMoveNext);
    print(response);
} on DioException catch (e) {
    print('Exception when calling ReceptionApi->moveClinicQueueNext: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **clinicQueueMoveNext** | [**ClinicQueueMoveNext**](ClinicQueueMoveNext.md)|  |

### Return type

[**StaffClinicQueue**](StaffClinicQueue.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rejectClinicAppointmentBooking**
> StaffAppointment rejectClinicAppointmentBooking(clinicId, appointmentId, clinicBookingRejection)



Current owner/office assistant rejects an unarrived booking, releases its slot and retains its record for phone follow-up. No automatic call.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getReceptionApi();
final int clinicId = 789; // int |
final String appointmentId = appointmentId_example; // String |
final ClinicBookingRejection clinicBookingRejection = ; // ClinicBookingRejection |

try {
    final response = api.rejectClinicAppointmentBooking(clinicId, appointmentId, clinicBookingRejection);
    print(response);
} on DioException catch (e) {
    print('Exception when calling ReceptionApi->rejectClinicAppointmentBooking: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **appointmentId** | **String**|  |
 **clinicBookingRejection** | [**ClinicBookingRejection**](ClinicBookingRejection.md)|  |

### Return type

[**StaffAppointment**](StaffAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateClinicQueueSettings**
> ClinicQueueSettings updateClinicQueueSettings(clinicId, clinicQueueUpdate)



Owner-only policy update with stale-state protection; no other clinic or in-progress consultation changes.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getReceptionApi();
final int clinicId = 789; // int |
final ClinicQueueUpdate clinicQueueUpdate = ; // ClinicQueueUpdate |

try {
    final response = api.updateClinicQueueSettings(clinicId, clinicQueueUpdate);
    print(response);
} on DioException catch (e) {
    print('Exception when calling ReceptionApi->updateClinicQueueSettings: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **clinicQueueUpdate** | [**ClinicQueueUpdate**](ClinicQueueUpdate.md)|  |

### Return type

[**ClinicQueueSettings**](ClinicQueueSettings.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
