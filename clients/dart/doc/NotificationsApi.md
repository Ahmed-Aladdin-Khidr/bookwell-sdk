# bookwell_sdk.api.NotificationsApi

## Load the API package
```dart
import 'package:bookwell_sdk/api.dart';
```

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getMyNotifications**](NotificationsApi.md#getmynotifications) | **GET** /me/notifications |
[**markMyNotificationRead**](NotificationsApi.md#markmynotificationread) | **POST** /me/notifications/{notificationId}/read |


# **getMyNotifications**
> NotificationPage getMyNotifications(limit, after, unreadOnly)



Live-verified recipient inbox only. Newest-first immutable event order uses occurredAt then id; cursor is opaque and never a browser route or analytics value. Each response rechecks current patient ownership or current scoped clinic staff access before returning items. Offboarded staff, deleted identities/patients and inaccessible appointments disappear from both items and unread count. Existing patient care remains readable after publication withdrawal/platform pause. Notification category is localized by the client; no patient names, contact details, clinical notes, free-form messages, provider errors or externally supplied URLs are stored in this projection. Counts and rows share a consistent database snapshot. Foreground polling is30seconds with cancellation/backoff/stale UI.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getNotificationsApi();
final int limit = 56; // int |
final String after = after_example; // String |
final bool unreadOnly = true; // bool |

try {
    final response = api.getMyNotifications(limit, after, unreadOnly);
    print(response);
} on DioException catch (e) {
    print('Exception when calling NotificationsApi->getMyNotifications: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **limit** | **int**|  | [optional] [default to 20]
 **after** | **String**|  | [optional]
 **unreadOnly** | **bool**|  | [optional] [default to false]

### Return type

[**NotificationPage**](NotificationPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **markMyNotificationRead**
> InboxNotification markMyNotificationRead(notificationId, notificationRead)



Only the current live recipient can acknowledge an accessible item. Recipient and appointment/clinic permissions are rechecked in the atomic write. First readAt is immutable; matching retries return the current item without moving its timestamp. Other recipients and no-longer-accessible items return404. No client timestamp, user/clinic identity, category or message may be submitted. All responses are no-store.

### Example
```dart
import 'package:bookwell_sdk/api.dart';

final api = BookwellSdk().getNotificationsApi();
final int notificationId = 789; // int |
final NotificationRead notificationRead = ; // NotificationRead |

try {
    final response = api.markMyNotificationRead(notificationId, notificationRead);
    print(response);
} on DioException catch (e) {
    print('Exception when calling NotificationsApi->markMyNotificationRead: $e\n');
}
```

### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **notificationId** | **int**|  |
 **notificationRead** | [**NotificationRead**](NotificationRead.md)|  |

### Return type

[**InboxNotification**](InboxNotification.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)
