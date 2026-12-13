# bookwell_sdk.api.CalendlyApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**beginCalendlyAuthorization**](CalendlyApi.md#begincalendlyauthorization) | **POST** /clinics/{clinicId}/integrations/calendly/authorize |
[**completeCalendlyAuthorization**](CalendlyApi.md#completecalendlyauthorization) | **POST** /clinics/{clinicId}/integrations/calendly/complete |
[**disconnectCalendly**](CalendlyApi.md#disconnectcalendly) | **DELETE** /clinics/{clinicId}/integrations/calendly |
[**getCalendlyConnection**](CalendlyApi.md#getcalendlyconnection) | **GET** /clinics/{clinicId}/integrations/calendly |
[**receiveCalendlyBrowserCallback**](CalendlyApi.md#receivecalendlybrowsercallback) | **GET** /integrations/calendly/callback |


# **beginCalendlyAuthorization**
> CalendlyAuthorization beginCalendlyAuthorization(clinicId, calendlyConnectStart)



Fresh Firebase verification and current clinician membership required. This endpoint alone allows exact-origin credentialed CORS for its short-lived HttpOnly browser binding; general account routes remain bearer-only. No patient information is shared.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getCalendlyApi();
final int clinicId = 789; // int |
final CalendlyConnectStart calendlyConnectStart = ; // CalendlyConnectStart |

try {
    final response = api.beginCalendlyAuthorization(clinicId, calendlyConnectStart);
    print(response);
} on DioException catch (e) {
    print('Exception when calling CalendlyApi->beginCalendlyAuthorization: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **calendlyConnectStart** | [**CalendlyConnectStart**](CalendlyConnectStart.md)|  |

### Return type

[**CalendlyAuthorization**](CalendlyAuthorization.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **completeCalendlyAuthorization**
> CalendlyConnection completeCalendlyAuthorization(clinicId, calendlyConnectComplete)



After the browser callback, fresh bearer authentication and explicit confirmation complete the same clinician/clinic attempt exactly once. Provider exchange uses server-held encrypted code/verifier; none is accepted from client fields.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getCalendlyApi();
final int clinicId = 789; // int |
final CalendlyConnectComplete calendlyConnectComplete = ; // CalendlyConnectComplete |

try {
    final response = api.completeCalendlyAuthorization(clinicId, calendlyConnectComplete);
    print(response);
} on DioException catch (e) {
    print('Exception when calling CalendlyApi->completeCalendlyAuthorization: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **calendlyConnectComplete** | [**CalendlyConnectComplete**](CalendlyConnectComplete.md)|  |

### Return type

[**CalendlyConnection**](CalendlyConnection.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **disconnectCalendly**
> CalendlyConnection disconnectCalendly(clinicId, calendlyDisconnect)



Explicitly disable this clinician connection locally before provider revocation. A pending upstream revocation must never permit new sync work.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getCalendlyApi();
final int clinicId = 789; // int |
final CalendlyDisconnect calendlyDisconnect = ; // CalendlyDisconnect |

try {
    final response = api.disconnectCalendly(clinicId, calendlyDisconnect);
    print(response);
} on DioException catch (e) {
    print('Exception when calling CalendlyApi->disconnectCalendly: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **calendlyDisconnect** | [**CalendlyDisconnect**](CalendlyDisconnect.md)|  |

### Return type

[**CalendlyConnection**](CalendlyConnection.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getCalendlyConnection**
> CalendlyConnection getCalendlyConnection(clinicId)



Current practitioner only; ownership or reception rights do not grant another clinician connection access. Provider tokens, state and codes never appear in this projection.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getCalendlyApi();
final int clinicId = 789; // int |

try {
    final response = api.getCalendlyConnection(clinicId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling CalendlyApi->getCalendlyConnection: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |

### Return type

[**CalendlyConnection**](CalendlyConnection.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **receiveCalendlyBrowserCallback**
> ApiError receiveCalendlyBrowserCallback(state, code, error)



Provider browser navigation only, never a client SDK login operation. State and HttpOnly browser binding must both match; stage the code encrypted and redirect to the fixed app without codes/state/identifiers. State alone never grants Firebase identity or a connected account. The freshly bearer-authenticated completion endpoint remains required.

### Example
```dart
import 'package:bookwell_sdk/api.dart';
// TODO Configure API key authorization: CalendlyBrowserBinding
//defaultApiClient.getAuthentication<ApiKeyAuth>('CalendlyBrowserBinding').apiKey = 'YOUR_API_KEY';
// uncomment below to setup prefix (e.g. Bearer) for API key, if needed
//defaultApiClient.getAuthentication<ApiKeyAuth>('CalendlyBrowserBinding').apiKeyPrefix = 'Bearer';

final api = BookwellSdk().getCalendlyApi();
final String state = state_example; // String |
final String code = code_example; // String |
final String error = error_example; // String |

try {
    final response = api.receiveCalendlyBrowserCallback(state, code, error);
    print(response);
} on DioException catch (e) {
    print('Exception when calling CalendlyApi->receiveCalendlyBrowserCallback: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **state** | **String**|  |
 **code** | **String**|  | [optional]
 **error** | **String**|  | [optional]

### Return type

[**ApiError**](ApiError.md)

### Authorization

[CalendlyBrowserBinding](../README.md#CalendlyBrowserBinding)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
