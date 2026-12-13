# bookwell_sdk.model.VideoSession

## Load the model package
```dart
import 'package:bookwell_sdk/api.dart';
```

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**sessionId** | **String** |  |
**epoch** | **String** |  |
**state** | **String** |  |
**participant** | **String** |  |
**expiresAt** | **int** |  |
**canAdmit** | **bool** |  |
**canSignal** | **bool** |  |
**connectivity** | **String** | Direct-only calls may fail on restrictive networks. No automatic paid fallback. |
**iceServers** | [**List&lt;VideoIceServer&gt;**](VideoIceServer.md) |  |
**generatedAt** | **int** |  |
**refreshAfterSeconds** | **int** |  |

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
