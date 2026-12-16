# bookwell_sdk.model.CheckInConfirmation

## Load the model package
```dart
import 'package:bookwell_sdk/api.dart';
```

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**confirmPresent** | **bool** | Receptionist or owner has verified physical patient presence. |
**patientPhone** | **String** | Private clinic contact, never AI context or analytics. No SMS ownership verification in early access. |
**patientName** | **String** | Only needed for an older booking without a saved contact name. | [optional]

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
