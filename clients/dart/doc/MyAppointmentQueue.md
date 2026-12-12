# bookwell_sdk.model.MyAppointmentQueue

## Load the model package
```dart
import 'package:bookwell_sdk/api.dart';
```

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**queue** | [**ClinicQueue**](ClinicQueue.md) |  |
**status** | **String** |  |
**position** | **int** | Own one-based position in the assigned clinician queue only; null before check-in, outside the appointment day, on handover, after start or in any terminal state. |
**practitionerAvailable** | **bool** |  |
**clinicianInConsultation** | **bool** | Whether the assigned clinician is currently with a patient; never an identity or consultation record. |
**isCurrentClinicDay** | **bool** |  |

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
