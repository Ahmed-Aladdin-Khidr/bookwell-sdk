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
**status** | **String** | Patient booking reserves immediately as scheduled. Office confirmation is optional in advance or combined with reception check-in. Existing clinical workflow states remain unchanged. |
**arrivalRequestedAt** | **int** | First patient arrival request; optional for pre-arrival API compatibility. | [optional]
**checkedInAt** | **int** | First staff-confirmed physical arrival; optional for pre-arrival API compatibility. | [optional]
**practitionerAvailable** | **bool** | Current assigned-practitioner access is still valid; false means the patient should contact the clinic for handover, not that the record has disappeared. |
**bookingConfirmedAt** | **int** | First clinic booking confirmation, distinct from physical arrival. Missing/null means reserved without recorded clinic confirmation. | [optional]
**cancellation** | [**ClinicCancellation**](ClinicCancellation.md) |  | [optional]

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
