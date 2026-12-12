# bookwell_sdk.api.AnalyticsApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**submitEvents**](AnalyticsApi.md#submitevents) | **POST** /events |


# **submitEvents**
> EventsAccepted submitEvents(usageBatch)



Send a bounded categorical batch. No personal or clinical content is accepted. Clients honor tracking opt-out before collection. Retries reuse event IDs.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAnalyticsApi();
final UsageBatch usageBatch = ; // UsageBatch |

try {
    final response = api.submitEvents(usageBatch);
    print(response);
} on DioException catch (e) {
    print('Exception when calling AnalyticsApi->submitEvents: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **usageBatch** | [**UsageBatch**](UsageBatch.md)|  |

### Return type

[**EventsAccepted**](EventsAccepted.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
