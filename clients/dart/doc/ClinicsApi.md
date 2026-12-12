# bookwell_sdk.api.ClinicsApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createClinic**](ClinicsApi.md#createclinic) | **POST** /clinics |


# **createClinic**
> ClinicMembership createClinic(clinicCreate)



### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getClinicsApi();
final ClinicCreate clinicCreate = ; // ClinicCreate |

try {
    final response = api.createClinic(clinicCreate);
    print(response);
} on DioException catch (e) {
    print('Exception when calling ClinicsApi->createClinic: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicCreate** | [**ClinicCreate**](ClinicCreate.md)|  |

### Return type

[**ClinicMembership**](ClinicMembership.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
