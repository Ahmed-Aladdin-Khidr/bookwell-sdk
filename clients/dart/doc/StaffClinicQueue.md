# bookwell_sdk.model.StaffClinicQueue

## Load the model package
```dart
import 'package:bookwell_sdk/api.dart';
```

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**queue** | [**ClinicQueue**](ClinicQueue.md) |  |
**arrivalRequests** | **int** | Clinic-wide unconfirmed current-day physical arrival requests. These are not public waiting counts. |
**appointments** | [**List&lt;StaffAppointment&gt;**](StaffAppointment.md) |  |
**nextAfter** | **String** |  |
**officeAppointments** | [**List&lt;OfficeAppointment&gt;**](OfficeAppointment.md) |  | [optional]
**queuePolicy** | **String** |  | [optional]
**queueRevision** | **int** |  | [optional]

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
