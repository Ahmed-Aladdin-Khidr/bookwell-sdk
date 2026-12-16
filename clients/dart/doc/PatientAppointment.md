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
**status** | **String** | New booking requests create pending_approval and reserve their slot. Owner or office-assistant approval creates scheduled; rejection creates rejected and releases the slot. Historical scheduled appointments remain approved. Physical arrival and consultation transitions require approval. |
**arrivalRequestedAt** | **int** | First patient arrival request; optional for pre-arrival API compatibility. | [optional]
**checkedInAt** | **int** | First staff-confirmed physical arrival; optional for pre-arrival API compatibility. | [optional]
**practitionerAvailable** | **bool** | Current assigned-practitioner access is still valid; false means the patient should contact the clinic for handover, not that the record has disappeared. |

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
