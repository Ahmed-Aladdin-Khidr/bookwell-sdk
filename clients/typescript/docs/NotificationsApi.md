# NotificationsApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getMyNotifications**](NotificationsApi.md#getmynotifications) | **GET** /me/notifications |  |
| [**markMyNotificationRead**](NotificationsApi.md#markmynotificationread) | **POST** /me/notifications/{notificationId}/read |  |



## getMyNotifications

> NotificationPage getMyNotifications(limit, after, unreadOnly)



Live-verified recipient inbox only. Newest-first immutable event order uses occurredAt then id; cursor is opaque and never a browser route or analytics value. Each response rechecks current patient ownership or current scoped clinic staff access before returning items. Offboarded staff, deleted identities/patients and inaccessible appointments disappear from both items and unread count. Existing patient care remains readable after publication withdrawal/platform pause. Notification category is localized by the client; no patient names, contact details, clinical notes, free-form messages, provider errors or externally supplied URLs are stored in this projection. Counts and rows share a consistent database snapshot. Foreground polling is30seconds with cancellation/backoff/stale UI.

### Example

```ts
import {
  Configuration,
  NotificationsApi,
} from '@aladdin/bookwell-client';
import type { GetMyNotificationsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new NotificationsApi(config);

  const body = {
    // number (optional)
    limit: 56,
    // string (optional)
    after: after_example,
    // boolean (optional)
    unreadOnly: true,
  } satisfies GetMyNotificationsRequest;

  try {
    const data = await api.getMyNotifications(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **limit** | `number` |  | [Optional] [Defaults to `20`] |
| **after** | `string` |  | [Optional] [Defaults to `undefined`] |
| **unreadOnly** | `boolean` |  | [Optional] [Defaults to `false`] |

### Return type

[**NotificationPage**](NotificationPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Bounded private inbox and accessible unread count. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## markMyNotificationRead

> InboxNotification markMyNotificationRead(notificationId, notificationRead)



Only the current live recipient can acknowledge an accessible item. Recipient and appointment/clinic permissions are rechecked in the atomic write. First readAt is immutable; matching retries return the current item without moving its timestamp. Other recipients and no-longer-accessible items return404. No client timestamp, user/clinic identity, category or message may be submitted. All responses are no-store.

### Example

```ts
import {
  Configuration,
  NotificationsApi,
} from '@aladdin/bookwell-client';
import type { MarkMyNotificationReadRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new NotificationsApi(config);

  const body = {
    // number
    notificationId: 789,
    // NotificationRead
    notificationRead: ...,
  } satisfies MarkMyNotificationReadRequest;

  try {
    const data = await api.markMyNotificationRead(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **notificationId** | `number` |  | [Defaults to `undefined`] |
| **notificationRead** | [NotificationRead](NotificationRead.md) |  | |

### Return type

[**InboxNotification**](InboxNotification.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Acknowledged current inbox item, with its first read timestamp. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
