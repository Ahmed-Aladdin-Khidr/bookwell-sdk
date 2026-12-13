# bookwell_sdk.model.UsageEvent

## Load the model package
```dart
import 'package:bookwell_sdk/api.dart';
```

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **String** |  |
**session** | **String** | Random session identifier; hashed by the collector, never an account identifier. |
**event** | **String** |  |
**screen** | **String** |  |
**outcome** | **String** |  |
**duration** | **int** |  |
**platform** | **String** |  |
**device** | **String** |  |
**language** | **String** |  |
**mode** | **String** |  |
**action** | **String** |  | [optional]
**step** | **int** |  | [optional]
**campaign** | **String** | Optional reviewed campaign category, captured only when analytics is permitted. Never accept arbitrary UTM strings, URLs, referrers, click IDs or identity values. Absence means unattributed, not a guessed direct visit. | [optional]

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
