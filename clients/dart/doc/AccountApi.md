# bookwell_sdk.api.AccountApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createSession**](AccountApi.md#createsession) | **POST** /session |
[**getAccount**](AccountApi.md#getaccount) | **GET** /me |
[**updateProfile**](AccountApi.md#updateprofile) | **PATCH** /me |


# **createSession**
> Account createSession()



Idempotently register a verified Firebase identity. No password is sent to this API. Existing accounts are returned without changing clinic roles.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAccountApi();

try {
    final response = api.createSession();
    print(response);
} on DioException catch (e) {
    print('Exception when calling AccountApi->createSession: $e\n');
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

[**Account**](Account.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getAccount**
> Account getAccount()



### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAccountApi();

try {
    final response = api.getAccount();
    print(response);
} on DioException catch (e) {
    print('Exception when calling AccountApi->getAccount: $e\n');
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

[**Account**](Account.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateProfile**
> User updateProfile(profileUpdate)



### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAccountApi();
final ProfileUpdate profileUpdate = ; // ProfileUpdate |

try {
    final response = api.updateProfile(profileUpdate);
    print(response);
} on DioException catch (e) {
    print('Exception when calling AccountApi->updateProfile: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **profileUpdate** | [**ProfileUpdate**](ProfileUpdate.md)|  |

### Return type

[**User**](User.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
