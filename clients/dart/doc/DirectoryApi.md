# bookwell_sdk.api.DirectoryApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getClinicDirectorySettings**](DirectoryApi.md#getclinicdirectorysettings) | **GET** /clinics/{clinicId}/directory |
[**getPublicClinic**](DirectoryApi.md#getpublicclinic) | **GET** /directory/{slug} |
[**listPublicClinics**](DirectoryApi.md#listpublicclinics) | **GET** /directory |
[**updateClinicDirectorySettings**](DirectoryApi.md#updateclinicdirectorysettings) | **PATCH** /clinics/{clinicId}/directory |


# **getClinicDirectorySettings**
> DirectorySettings getClinicDirectorySettings(clinicId)



Owner-only draft/public settings. New clinics are unpublished and have no profile.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getDirectoryApi();
final int clinicId = 789; // int |

try {
    final response = api.getClinicDirectorySettings(clinicId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling DirectoryApi->getClinicDirectorySettings: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |

### Return type

[**DirectorySettings**](DirectorySettings.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPublicClinic**
> PublicClinic getPublicClinic(slug)



An explicitly published clinic profile. Private or withdrawn clinics return404.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getDirectoryApi();
final String slug = slug_example; // String |

try {
    final response = api.getPublicClinic(slug);
    print(response);
} on DioException catch (e) {
    print('Exception when calling DirectoryApi->getPublicClinic: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **slug** | **String**|  |

### Return type

[**PublicClinic**](PublicClinic.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listPublicClinics**
> DirectoryPage listPublicClinics(limit, after, specialty, location)



Only explicitly published clinic summaries. No staff, patient or appointment data.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getDirectoryApi();
final int limit = 56; // int |
final int after = 789; // int |
final String specialty = specialty_example; // String |
final String location = location_example; // String |

try {
    final response = api.listPublicClinics(limit, after, specialty, location);
    print(response);
} on DioException catch (e) {
    print('Exception when calling DirectoryApi->listPublicClinics: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **limit** | **int**|  | [optional] [default to 12]
 **after** | **int**|  | [optional] [default to 0]
 **specialty** | **String**|  | [optional]
 **location** | **String**|  | [optional]

### Return type

[**DirectoryPage**](DirectoryPage.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateClinicDirectorySettings**
> DirectorySettings updateClinicDirectorySettings(clinicId, directoryUpdate)



Owner-only explicit publication or withdrawal. Publishing requires profile and confirmPublic=true. Public contact fields are never copied from accounts. published=false withdraws immediately and may omit profile to retain the owner's draft. No availability or verification claims are invented.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getDirectoryApi();
final int clinicId = 789; // int |
final DirectoryUpdate directoryUpdate = ; // DirectoryUpdate |

try {
    final response = api.updateClinicDirectorySettings(clinicId, directoryUpdate);
    print(response);
} on DioException catch (e) {
    print('Exception when calling DirectoryApi->updateClinicDirectorySettings: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **directoryUpdate** | [**DirectoryUpdate**](DirectoryUpdate.md)|  |

### Return type

[**DirectorySettings**](DirectorySettings.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
