# bookwell_sdk.model.OfficeAppointment

## Load the model package
```dart
import 'package:bookwell_sdk/api.dart';
```

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **String** |  |
**clinicId** | **int** |  |
**slotId** | **String** |  |
**source_** | **String** |  |
**contact** | [**ClinicPatientContact**](ClinicPatientContact.md) |  |
**practitioner** | [**AppointmentPractitioner**](AppointmentPractitioner.md) |  |
**startsAt** | **int** |  |
**endsAt** | **int** |  |
**timezone** | **String** |  |
**status** | **String** |  |
**bookingConfirmedAt** | **int** |  |
**checkedInAt** | **int** |  |
**queueRank** | **int** |  | [optional]
**canManageConsultation** | **bool** |  |
**cancellation** | [**ClinicCancellation**](ClinicCancellation.md) |  | [optional]

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
