# bookwell_sdk.api.QueueApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getMyAppointmentQueue**](QueueApi.md#getmyappointmentqueue) | **GET** /me/appointments/{appointmentId}/queue |
[**getPublicClinicQueue**](QueueApi.md#getpublicclinicqueue) | **GET** /directory/{slug}/queue |


# **getMyAppointmentQueue**
> MyAppointmentQueue getMyAppointmentQueue(appointmentId)



Live-verified patient ownership is required. Existing care remains available after publication withdrawal or platform pause. A position exists only while physically checked-in today for a current practitioner. Order is first check-in timestamp then appointment ID within this clinician's clinic-local-day queue; it does not promise an appointment time or expose anyone else's identity.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getQueueApi();
final String appointmentId = appointmentId_example; // String |

try {
    final response = api.getMyAppointmentQueue(appointmentId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling QueueApi->getMyAppointmentQueue: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appointmentId** | **String**|  |

### Return type

[**MyAppointmentQueue**](MyAppointmentQueue.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPublicClinicQueue**
> ClinicQueue getPublicClinicQueue(slug)



Current clinic-local-day physical waiting/in-consultation totals for an active owner-published clinic. No patient names, identifiers, contact details, booking lists or individual tickets are exposed. Withdrawn/platform-paused clinics return404. No Firebase guest session is created.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getQueueApi();
final String slug = slug_example; // String |

try {
    final response = api.getPublicClinicQueue(slug);
    print(response);
} on DioException catch (e) {
    print('Exception when calling QueueApi->getPublicClinicQueue: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **slug** | **String**|  |

### Return type

[**ClinicQueue**](ClinicQueue.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
