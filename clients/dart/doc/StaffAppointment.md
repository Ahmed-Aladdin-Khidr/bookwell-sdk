# bookwell_sdk.model.StaffAppointment

## Load the model package
```dart
import 'package:bookwell_sdk/api.dart';
```

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**appointment** | [**PatientAppointment**](PatientAppointment.md) |  |
**patient** | [**AppointmentPatientContact**](AppointmentPatientContact.md) |  |
**canManageConsultation** | **bool** | Server-computed current assigned-practitioner access for this viewer. Missing means false. Clinic ownership alone does not grant access; this is a UI capability hint and the server always rechecks transitions. | [optional]
**canConfirmBooking** | **bool** | Current owner/office-assistant capability hint; server rechecks all writes. | [optional]
**canRejectBooking** | **bool** |  | [optional]
**queueRank** | **int** |  | [optional]

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
