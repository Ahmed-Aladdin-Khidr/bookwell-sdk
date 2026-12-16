# bookwell_sdk.model.AppointmentCreate

## Load the model package
```dart
import 'package:bookwell_sdk/api.dart';
```

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**slotId** | **String** |  |
**confirmClinicAccess** | **bool** |  |
**confirmClinicApproval** | **bool** | Client shows that submission is a request requiring clinic approval, not a confirmed booking. Older clients must upgrade before creating requests. |
**patientPhone** | **String** | Required appointment contact number in international format. Private clinic contact data, never AI context or analytics. Ownership is not SMS-verified. |
**patientName** | **String** | Optional patient-provided contact name for this request; missing or empty is allowed. Never AI context or analytics. | [optional]
**requestId** | **String** |  |

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
