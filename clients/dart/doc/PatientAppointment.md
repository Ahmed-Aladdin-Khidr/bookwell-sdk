# bookwell_sdk.model.PatientAppointment

## Load the model package
```dart
import 'package:bookwell_sdk/api.dart';
```

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **String** |  |
**slotId** | **String** |  |
**clinic** | [**AppointmentClinic**](AppointmentClinic.md) |  |
**practitioner** | [**AppointmentPractitioner**](AppointmentPractitioner.md) |  |
**startsAt** | **int** |  |
**endsAt** | **int** |  |
**kind** | **String** |  |
**status** | **String** | Shared workflow vocabulary; booking creates scheduled and patient cancellation creates cancelled. Later clinic workflow operations own the other transitions. |
**arrivalRequestedAt** | **int** | First patient arrival request; optional for pre-arrival API compatibility. | [optional]
**checkedInAt** | **int** | First staff-confirmed physical arrival; optional for pre-arrival API compatibility. | [optional]
**practitionerAvailable** | **bool** | Current assigned-practitioner access is still valid; false means the patient should contact the clinic for handover, not that the record has disappeared. |

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
