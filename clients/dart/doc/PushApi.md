# bookwell_sdk.api.PushApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**disableMyPushInstallation**](PushApi.md#disablemypushinstallation) | **DELETE** /me/push/installations/{installationId} |
[**getMyPushInstallation**](PushApi.md#getmypushinstallation) | **GET** /me/push/installations/{installationId} |
[**getPushConfiguration**](PushApi.md#getpushconfiguration) | **GET** /me/push/configuration |
[**registerAndroidPush**](PushApi.md#registerandroidpush) | **POST** /me/push/android |
[**registerWebPush**](PushApi.md#registerwebpush) | **POST** /me/push/web |
[**testMyPushInstallation**](PushApi.md#testmypushinstallation) | **POST** /me/push/installations/{installationId}/test |


# **disableMyPushInstallation**
> PushInstallation disableMyPushInstallation(installationId, pushDisable)



Disable using a version-bound explicit command. Clients also remove their OS subscription/token on logout.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getPushApi();
final String installationId = installationId_example; // String |
final PushDisable pushDisable = ; // PushDisable |

try {
    final response = api.disableMyPushInstallation(installationId, pushDisable);
    print(response);
} on DioException catch (e) {
    print('Exception when calling PushApi->disableMyPushInstallation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **installationId** | **String**|  |
 **pushDisable** | [**PushDisable**](PushDisable.md)|  |

### Return type

[**PushInstallation**](PushInstallation.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getMyPushInstallation**
> PushInstallation getMyPushInstallation(installationId)



Read only this identity-scoped installation projection.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getPushApi();
final String installationId = installationId_example; // String |

try {
    final response = api.getMyPushInstallation(installationId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling PushApi->getMyPushInstallation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **installationId** | **String**|  |

### Return type

[**PushInstallation**](PushInstallation.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPushConfiguration**
> PushConfiguration getPushConfiguration()



Read supported push capabilities; no private provider credentials are returned.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getPushApi();

try {
    final response = api.getPushConfiguration();
    print(response);
} on DioException catch (e) {
    print('Exception when calling PushApi->getPushConfiguration: $e\n');
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

[**PushConfiguration**](PushConfiguration.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **registerAndroidPush**
> PushInstallation registerAndroidPush(androidPushRegistration)



Register a native Android delivery token after permission; no public iOS native delivery is implied.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getPushApi();
final AndroidPushRegistration androidPushRegistration = ; // AndroidPushRegistration |

try {
    final response = api.registerAndroidPush(androidPushRegistration);
    print(response);
} on DioException catch (e) {
    print('Exception when calling PushApi->registerAndroidPush: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **androidPushRegistration** | [**AndroidPushRegistration**](AndroidPushRegistration.md)|  |

### Return type

[**PushInstallation**](PushInstallation.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **registerWebPush**
> PushInstallation registerWebPush(webPushRegistration)



Register after explicit OS/browser notification permission. Encrypted delivery keys remain server-side.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getPushApi();
final WebPushRegistration webPushRegistration = ; // WebPushRegistration |

try {
    final response = api.registerWebPush(webPushRegistration);
    print(response);
} on DioException catch (e) {
    print('Exception when calling PushApi->registerWebPush: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **webPushRegistration** | [**WebPushRegistration**](WebPushRegistration.md)|  |

### Return type

[**PushInstallation**](PushInstallation.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **testMyPushInstallation**
> PushTestReceipt testMyPushInstallation(installationId, pushTest)



Queue one rate-limited generic self-test; queued does not mean delivered.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getPushApi();
final String installationId = installationId_example; // String |
final PushTest pushTest = ; // PushTest |

try {
    final response = api.testMyPushInstallation(installationId, pushTest);
    print(response);
} on DioException catch (e) {
    print('Exception when calling PushApi->testMyPushInstallation: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **installationId** | **String**|  |
 **pushTest** | [**PushTest**](PushTest.md)|  |

### Return type

[**PushTestReceipt**](PushTestReceipt.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
