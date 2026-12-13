# bookwell_sdk.api.VideoApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**admitVideoConsultation**](VideoApi.md#admitvideoconsultation) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/video/admit |
[**endVideoConsultation**](VideoApi.md#endvideoconsultation) | **POST** /video/{sessionId}/end |
[**getClinicVideoConsultation**](VideoApi.md#getclinicvideoconsultation) | **GET** /clinics/{clinicId}/appointments/{appointmentId}/video |
[**getMyVideoConsultation**](VideoApi.md#getmyvideoconsultation) | **GET** /me/appointments/{appointmentId}/video |
[**getVideoSession**](VideoApi.md#getvideosession) | **GET** /video/{sessionId} |
[**getVideoSignals**](VideoApi.md#getvideosignals) | **GET** /video/{sessionId}/signals |
[**requestVideoConsultation**](VideoApi.md#requestvideoconsultation) | **POST** /me/appointments/{appointmentId}/video |
[**sendVideoSignal**](VideoApi.md#sendvideosignal) | **POST** /video/{sessionId}/signals |


# **admitVideoConsultation**
> VideoSession admitVideoConsultation(appointmentId, clinicId, videoAdmission)



Assigned active clinician deliberately admits a waiting patient. Admission rotates the signaling epoch and enforces one active consultation across clinics.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getVideoApi();
final String appointmentId = appointmentId_example; // String |
final int clinicId = 789; // int |
final VideoAdmission videoAdmission = ; // VideoAdmission |

try {
    final response = api.admitVideoConsultation(appointmentId, clinicId, videoAdmission);
    print(response);
} on DioException catch (e) {
    print('Exception when calling VideoApi->admitVideoConsultation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appointmentId** | **String**|  |
 **clinicId** | **int**|  |
 **videoAdmission** | [**VideoAdmission**](VideoAdmission.md)|  |

### Return type

[**VideoSession**](VideoSession.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **endVideoConsultation**
> VideoSession endVideoConsultation(sessionId, videoEnd)



Either current participant may end or withdraw the matching epoch. Remove ephemeral signaling and require clients to stop media tracks.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getVideoApi();
final String sessionId = sessionId_example; // String |
final VideoEnd videoEnd = ; // VideoEnd |

try {
    final response = api.endVideoConsultation(sessionId, videoEnd);
    print(response);
} on DioException catch (e) {
    print('Exception when calling VideoApi->endVideoConsultation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **sessionId** | **String**|  |
 **videoEnd** | [**VideoEnd**](VideoEnd.md)|  |

### Return type

[**VideoSession**](VideoSession.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getClinicVideoConsultation**
> VideoSession getClinicVideoConsultation(appointmentId, clinicId)



Assigned active clinician only. Owners and receptionists gain no video access from administrative permissions.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getVideoApi();
final String appointmentId = appointmentId_example; // String |
final int clinicId = 789; // int |

try {
    final response = api.getClinicVideoConsultation(appointmentId, clinicId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling VideoApi->getClinicVideoConsultation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appointmentId** | **String**|  |
 **clinicId** | **int**|  |

### Return type

[**VideoSession**](VideoSession.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getMyVideoConsultation**
> VideoSession getMyVideoConsultation(appointmentId)



Only the current patient may inspect their scheduled video appointment request.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getVideoApi();
final String appointmentId = appointmentId_example; // String |

try {
    final response = api.getMyVideoConsultation(appointmentId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling VideoApi->getMyVideoConsultation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appointmentId** | **String**|  |

### Return type

[**VideoSession**](VideoSession.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getVideoSession**
> VideoSession getVideoSession(sessionId)



Current patient or assigned active clinician only; reauthorize every request and clear expired signaling.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getVideoApi();
final String sessionId = sessionId_example; // String |

try {
    final response = api.getVideoSession(sessionId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling VideoApi->getVideoSession: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **sessionId** | **String**|  |

### Return type

[**VideoSession**](VideoSession.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getVideoSignals**
> VideoSignalPage getVideoSignals(sessionId, epoch, after)



Admitted current participants only. Return only the other participant signals for this epoch; no media is recorded.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getVideoApi();
final String sessionId = sessionId_example; // String |
final String epoch = epoch_example; // String |
final int after = 789; // int |

try {
    final response = api.getVideoSignals(sessionId, epoch, after);
    print(response);
} on DioException catch (e) {
    print('Exception when calling VideoApi->getVideoSignals: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **sessionId** | **String**|  |
 **epoch** | **String**|  |
 **after** | **int**|  | [optional] [default to 0]

### Return type

[**VideoSignalPage**](VideoSignalPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **requestVideoConsultation**
> VideoSession requestVideoConsultation(appointmentId, videoRequest)



Explicitly request the assigned clinician for a scheduled video appointment. The server enforces ownership and time eligibility; replaying a request never starts media.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getVideoApi();
final String appointmentId = appointmentId_example; // String |
final VideoRequest videoRequest = ; // VideoRequest |

try {
    final response = api.requestVideoConsultation(appointmentId, videoRequest);
    print(response);
} on DioException catch (e) {
    print('Exception when calling VideoApi->requestVideoConsultation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **appointmentId** | **String**|  |
 **videoRequest** | [**VideoRequest**](VideoRequest.md)|  |

### Return type

[**VideoSession**](VideoSession.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **sendVideoSignal**
> VideoSignalReceipt sendVideoSignal(sessionId, videoSignalCreate)



Admitted current participants only. Validate signaling type and payload server-side, deduplicate clientId, bound session traffic and reject stale epochs. Never log SDP or ICE.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getVideoApi();
final String sessionId = sessionId_example; // String |
final VideoSignalCreate videoSignalCreate = ; // VideoSignalCreate |

try {
    final response = api.sendVideoSignal(sessionId, videoSignalCreate);
    print(response);
} on DioException catch (e) {
    print('Exception when calling VideoApi->sendVideoSignal: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **sessionId** | **String**|  |
 **videoSignalCreate** | [**VideoSignalCreate**](VideoSignalCreate.md)|  |

### Return type

[**VideoSignalReceipt**](VideoSignalReceipt.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
