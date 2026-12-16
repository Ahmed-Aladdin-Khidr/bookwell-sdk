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
**canApproveBooking** | **bool** | Current owner or office-assistant permission for a pending request. Missing means false; the server always rechecks before deciding. | [optional]
**canManageConsultation** | **bool** | Server-computed current assigned-practitioner access for this viewer. Missing means false. Clinic ownership alone does not grant access; this is a UI capability hint and the server always rechecks transitions. | [optional]

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
