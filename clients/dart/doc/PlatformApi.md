# bookwell_sdk.api.PlatformApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getPlatformAccess**](PlatformApi.md#getplatformaccess) | **GET** /platform/access |
[**getPlatformAudit**](PlatformApi.md#getplatformaudit) | **GET** /platform/audit |
[**getPlatformClinics**](PlatformApi.md#getplatformclinics) | **GET** /platform/clinics |
[**getPlatformOverview**](PlatformApi.md#getplatformoverview) | **GET** /platform/overview |
[**updatePlatformClinicModeration**](PlatformApi.md#updateplatformclinicmoderation) | **PATCH** /platform/clinics/{clinicId}/moderation |


# **getPlatformAccess**
> PlatformAccess getPlatformAccess()



Platform permission is granted only by a server-configured allowlist of live verified Firebase UIDs. Clinic ownership, email addresses and client claims do not grant this permission. Missing or revoked permission returns 403, never platform data.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getPlatformApi();

try {
    final response = api.getPlatformAccess();
    print(response);
} on DioException catch (e) {
    print('Exception when calling PlatformApi->getPlatformAccess: $e\n');
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

[**PlatformAccess**](PlatformAccess.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPlatformAudit**
> PlatformAuditPage getPlatformAudit(limit, after)



Private append-only moderation history, ascending by audit ID. Actor keys are server-generated pseudonyms; Firebase UIDs, emails, tokens and raw request data are never returned.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getPlatformApi();
final int limit = 56; // int |
final int after = 789; // int |

try {
    final response = api.getPlatformAudit(limit, after);
    print(response);
} on DioException catch (e) {
    print('Exception when calling PlatformApi->getPlatformAudit: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **limit** | **int**|  | [optional] [default to 25]
 **after** | **int**|  | [optional] [default to 0]

### Return type

[**PlatformAuditPage**](PlatformAuditPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPlatformClinics**
> PlatformClinicPage getPlatformClinics(limit, after)



### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getPlatformApi();
final int limit = 56; // int |
final int after = 789; // int |

try {
    final response = api.getPlatformClinics(limit, after);
    print(response);
} on DioException catch (e) {
    print('Exception when calling PlatformApi->getPlatformClinics: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **limit** | **int**|  | [optional] [default to 25]
 **after** | **int**|  | [optional] [default to 0]

### Return type

[**PlatformClinicPage**](PlatformClinicPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPlatformOverview**
> PlatformOverview getPlatformOverview()



Aggregate operational counts only. No patient contacts, clinical records or provider credentials.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getPlatformApi();

try {
    final response = api.getPlatformOverview();
    print(response);
} on DioException catch (e) {
    print('Exception when calling PlatformApi->getPlatformOverview: $e\n');
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

[**PlatformOverview**](PlatformOverview.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updatePlatformClinicModeration**
> PlatformClinic updatePlatformClinicModeration(clinicId, platformModerationUpdate)



Atomically change directory and new-booking eligibility with an audit entry. Pausing hides public directory/availability and prevents new bookings; existing appointment access, cancellation and clinic care continue. Clinic owners cannot override a platform pause. Version mismatch returns 409. An identical requestId replay returns the original result; reusing it with different input returns 409. No arbitrary text or client actor identity is accepted.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getPlatformApi();
final int clinicId = 789; // int |
final PlatformModerationUpdate platformModerationUpdate = ; // PlatformModerationUpdate |

try {
    final response = api.updatePlatformClinicModeration(clinicId, platformModerationUpdate);
    print(response);
} on DioException catch (e) {
    print('Exception when calling PlatformApi->updatePlatformClinicModeration: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **platformModerationUpdate** | [**PlatformModerationUpdate**](PlatformModerationUpdate.md)|  |

### Return type

[**PlatformClinic**](PlatformClinic.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
