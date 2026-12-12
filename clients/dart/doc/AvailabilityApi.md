# bookwell_sdk.api.AvailabilityApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**cancelSlot**](AvailabilityApi.md#cancelslot) | **DELETE** /clinics/{clinicId}/slots/{slotId} |
[**createSlot**](AvailabilityApi.md#createslot) | **POST** /clinics/{clinicId}/slots |
[**getPublicSlot**](AvailabilityApi.md#getpublicslot) | **GET** /directory/{slug}/availability/{slotId} |
[**listManagedSlots**](AvailabilityApi.md#listmanagedslots) | **GET** /clinics/{clinicId}/slots |
[**listPublicSlots**](AvailabilityApi.md#listpublicslots) | **GET** /directory/{slug}/availability |


# **cancelSlot**
> ManagedSlot cancelSlot(clinicId, slotId)



Owners or the assigned practitioner may withdraw an open upcoming slot. Cancellation is idempotent; a booked slot conflicts and must use appointment cancellation instead. A receptionist or patient cannot withdraw availability. Membership is rechecked in the write.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAvailabilityApi();
final int clinicId = 789; // int |
final String slotId = slotId_example; // String |

try {
    final response = api.cancelSlot(clinicId, slotId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling AvailabilityApi->cancelSlot: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **slotId** | **String**|  |

### Return type

[**ManagedSlot**](ManagedSlot.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createSlot**
> ManagedSlot createSlot(clinicId, slotCreate)



An owner may create a slot for a current practitioner in their clinic; a practitioner may create only their own. Receptionists and patients cannot create availability. Starts within the next90days; duration5–180minutes in5minute increments. Overlapping active slots for the same practitioner across clinics conflict atomically. Reusing a requestId returns the original slot if its input matches, otherwise409. Public labels require explicit publication consent.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAvailabilityApi();
final int clinicId = 789; // int |
final SlotCreate slotCreate = ; // SlotCreate |

try {
    final response = api.createSlot(clinicId, slotCreate);
    print(response);
} on DioException catch (e) {
    print('Exception when calling AvailabilityApi->createSlot: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **slotCreate** | [**SlotCreate**](SlotCreate.md)|  |

### Return type

[**ManagedSlot**](ManagedSlot.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPublicSlot**
> PublicSlot getPublicSlot(slug, slotId)



Retrieve one current upcoming open slot from its published clinic, including times selected from later availability pages. Allows confirmation after sign-in without trusting labels or timestamps from a URL or scanning arbitrary pages. Same publication/current-practitioner and90day rules as public listing; booked, withdrawn, past, mismatched and private slots are not found. No patient, booking, account or private staff fields are exposed.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAvailabilityApi();
final String slug = slug_example; // String |
final String slotId = slotId_example; // String |

try {
    final response = api.getPublicSlot(slug, slotId);
    print(response);
} on DioException catch (e) {
    print('Exception when calling AvailabilityApi->getPublicSlot: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **slug** | **String**|  |
 **slotId** | **String**|  |

### Return type

[**PublicSlot**](PublicSlot.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listManagedSlots**
> ManagedSlotPage listManagedSlots(clinicId, from, after, limit)



Clinic owners and receptionists see their clinic's slots; other practitioners see only their own. Patients and unrelated accounts have no access. Includes cancelled slots for staff visibility.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAvailabilityApi();
final int clinicId = 789; // int |
final int from = 789; // int | UTC epoch milliseconds; past instants are clamped to now.
final String after = after_example; // String | Opaque chronological continuation from the preceding page; never a bearer token.
final int limit = 56; // int |

try {
    final response = api.listManagedSlots(clinicId, from, after, limit);
    print(response);
} on DioException catch (e) {
    print('Exception when calling AvailabilityApi->listManagedSlots: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **clinicId** | **int**|  |
 **from** | **int**| UTC epoch milliseconds; past instants are clamped to now. | [optional]
 **after** | **String**| Opaque chronological continuation from the preceding page; never a bearer token. | [optional]
 **limit** | **int**|  | [optional] [default to 20]

### Return type

[**ManagedSlotPage**](ManagedSlotPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listPublicSlots**
> PublicSlotPage listPublicSlots(slug, from, after, limit)



Upcoming open slots from an explicitly published clinic. Public clinician labels are deliberately supplied by staff; no patient, staff-account or booking identifiers are exposed. An unpublished clinic is not found. Instants are UTC epoch milliseconds, displayed in the clinic timezone.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getAvailabilityApi();
final String slug = slug_example; // String |
final int from = 789; // int | UTC epoch milliseconds; past instants are clamped to now.
final String after = after_example; // String | Opaque chronological continuation from the preceding page; never a bearer token.
final int limit = 56; // int |

try {
    final response = api.listPublicSlots(slug, from, after, limit);
    print(response);
} on DioException catch (e) {
    print('Exception when calling AvailabilityApi->listPublicSlots: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **slug** | **String**|  |
 **from** | **int**| UTC epoch milliseconds; past instants are clamped to now. | [optional]
 **after** | **String**| Opaque chronological continuation from the preceding page; never a bearer token. | [optional]
 **limit** | **int**|  | [optional] [default to 20]

### Return type

[**PublicSlotPage**](PublicSlotPage.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
