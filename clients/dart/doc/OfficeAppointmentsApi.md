# bookwell_sdk.api.OfficeAppointmentsApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**completeOfficeConsultation**](OfficeAppointmentsApi.md#completeofficeconsultation) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/consultation/complete |
[**confirmOfficeAppointmentArrival**](OfficeAppointmentsApi.md#confirmofficeappointmentarrival) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/arrival |
[**confirmOfficeAppointmentBooking**](OfficeAppointmentsApi.md#confirmofficeappointmentbooking) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/confirmation |
[**createOfficeAppointment**](OfficeAppointmentsApi.md#createofficeappointment) | **POST** /clinics/{clinicId}/office-appointments |
[**getOfficeAppointment**](OfficeAppointmentsApi.md#getofficeappointment) | **GET** /clinics/{clinicId}/office-appointments/{appointmentId} |
[**listOfficeAppointments**](OfficeAppointmentsApi.md#listofficeappointments) | **GET** /clinics/{clinicId}/office-appointments |
[**rejectOfficeAppointmentBooking**](OfficeAppointmentsApi.md#rejectofficeappointmentbooking) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/rejection |
[**startOfficeConsultation**](OfficeAppointmentsApi.md#startofficeconsultation) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/consultation/start |


# **completeOfficeConsultation**
> OfficeAppointment completeOfficeConsultation(clinicId, appointmentId, consultationComplete)



Current assigned practitioner only; retain the first completion record.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getOfficeAppointmentsApi();
final int clinicId = 789; // int |
final String appointmentId = appointmentId_example; // String |
final ConsultationComplete consultationComplete = ; // ConsultationComplete |

try {
    final response = api.completeOfficeConsultation(clinicId, appointmentId, consultationComplete);
    print(response);
} on DioException catch (e) {
    print('Exception when calling OfficeAppointmentsApi->completeOfficeConsultation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **appointmentId** | **String**|  |
 **consultationComplete** | [**ConsultationComplete**](ConsultationComplete.md)|  |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **confirmOfficeAppointmentArrival**
> OfficeAppointment confirmOfficeAppointmentArrival(clinicId, appointmentId, checkInConfirmation)



Owner/office assistant matches the supplied phone and confirms physical presence. No patient login or phone OTP is required at reception. Repeats retain the first timestamp.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getOfficeAppointmentsApi();
final int clinicId = 789; // int |
final String appointmentId = appointmentId_example; // String |
final CheckInConfirmation checkInConfirmation = ; // CheckInConfirmation |

try {
    final response = api.confirmOfficeAppointmentArrival(clinicId, appointmentId, checkInConfirmation);
    print(response);
} on DioException catch (e) {
    print('Exception when calling OfficeAppointmentsApi->confirmOfficeAppointmentArrival: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **appointmentId** | **String**|  |
 **checkInConfirmation** | [**CheckInConfirmation**](CheckInConfirmation.md)|  |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **confirmOfficeAppointmentBooking**
> OfficeAppointment confirmOfficeAppointmentBooking(clinicId, appointmentId, bookingConfirmation)



Owner/office assistant confirms a manual reservation without asserting arrival.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getOfficeAppointmentsApi();
final int clinicId = 789; // int |
final String appointmentId = appointmentId_example; // String |
final BookingConfirmation bookingConfirmation = ; // BookingConfirmation |

try {
    final response = api.confirmOfficeAppointmentBooking(clinicId, appointmentId, bookingConfirmation);
    print(response);
} on DioException catch (e) {
    print('Exception when calling OfficeAppointmentsApi->confirmOfficeAppointmentBooking: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **appointmentId** | **String**|  |
 **bookingConfirmation** | [**BookingConfirmation**](BookingConfirmation.md)|  |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createOfficeAppointment**
> OfficeAppointment createOfficeAppointment(clinicId, officeAppointmentCreate)



Current owner/office assistant reserves an existing clinic slot. Explicit same-clinic unarrived replacement is atomic and retains the original cancelled record. Physical presence can be confirmed in this command; no fake authentication account is created.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getOfficeAppointmentsApi();
final int clinicId = 789; // int |
final OfficeAppointmentCreate officeAppointmentCreate = ; // OfficeAppointmentCreate |

try {
    final response = api.createOfficeAppointment(clinicId, officeAppointmentCreate);
    print(response);
} on DioException catch (e) {
    print('Exception when calling OfficeAppointmentsApi->createOfficeAppointment: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **officeAppointmentCreate** | [**OfficeAppointmentCreate**](OfficeAppointmentCreate.md)|  |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getOfficeAppointment**
> OfficeAppointment getOfficeAppointment(clinicId, appointmentId)



Reauthorize current clinic access; owner/office staff or the assigned practitioner only.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getOfficeAppointmentsApi();
final int clinicId = 789; // int |
final String appointmentId = appointmentId_example; // String |

try {
    final response = api.getOfficeAppointment(clinicId, appointmentId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling OfficeAppointmentsApi->getOfficeAppointment: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **appointmentId** | **String**|  |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listOfficeAppointments**
> OfficeAppointmentPage listOfficeAppointments(clinicId, from, until, after, limit)



Current owner/office staff or assigned practitioner only; current-day default, optional bounded seven-day range.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getOfficeAppointmentsApi();
final int clinicId = 789; // int |
final int from = 789; // int |
final int until = 789; // int |
final String after = after_example; // String |
final int limit = 789; // int |

try {
    final response = api.listOfficeAppointments(clinicId, from, until, after, limit);
    print(response);
} on DioException catch (e) {
    print('Exception when calling OfficeAppointmentsApi->listOfficeAppointments: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **from** | **int**|  | [optional]
 **until** | **int**|  | [optional]
 **after** | **String**|  | [optional]
 **limit** | **int**|  | [optional]

### Return type

[**OfficeAppointmentPage**](OfficeAppointmentPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rejectOfficeAppointmentBooking**
> OfficeAppointment rejectOfficeAppointmentBooking(clinicId, appointmentId, clinicBookingRejection)



Owner/office assistant cancels a manual reservation or waiting visit, retains its contact/history and releases the slot. In-progress care cannot be reassigned.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getOfficeAppointmentsApi();
final int clinicId = 789; // int |
final String appointmentId = appointmentId_example; // String |
final ClinicBookingRejection clinicBookingRejection = ; // ClinicBookingRejection |

try {
    final response = api.rejectOfficeAppointmentBooking(clinicId, appointmentId, clinicBookingRejection);
    print(response);
} on DioException catch (e) {
    print('Exception when calling OfficeAppointmentsApi->rejectOfficeAppointmentBooking: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **appointmentId** | **String**|  |
 **clinicBookingRejection** | [**ClinicBookingRejection**](ClinicBookingRejection.md)|  |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **startOfficeConsultation**
> OfficeAppointment startOfficeConsultation(clinicId, appointmentId, consultationStart)



Current assigned practitioner only, for a confirmed-present clinic visit. Ownership or receptionist role alone does not grant clinical control. Enforce one consultation across registered and office patients.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getOfficeAppointmentsApi();
final int clinicId = 789; // int |
final String appointmentId = appointmentId_example; // String |
final ConsultationStart consultationStart = ; // ConsultationStart |

try {
    final response = api.startOfficeConsultation(clinicId, appointmentId, consultationStart);
    print(response);
} on DioException catch (e) {
    print('Exception when calling OfficeAppointmentsApi->startOfficeConsultation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **appointmentId** | **String**|  |
 **consultationStart** | [**ConsultationStart**](ConsultationStart.md)|  |

### Return type

[**OfficeAppointment**](OfficeAppointment.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
