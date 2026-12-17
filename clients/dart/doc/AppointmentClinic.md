# bookwell_sdk.model.AppointmentClinic

## Load the model package
```dart
import 'package:bookwell_sdk/api.dart';
```

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clinicId** | **int** |  |
**slug** | **String** |  |
**name** | **String** |  |
**nameAr** | **String** |  |
**location** | **String** |  |
**locationAr** | **String** |  |
**publicPhone** | **String** |  |
**additionalPublicPhones** | **Set&lt;String&gt;** | Optional additional owner-published clinic numbers. The legacy publicPhone stays the primary number; absent means unchanged on older profile writes. | [optional]
**publicEmail** | **String** |  |
**timezone** | **String** |  |

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
