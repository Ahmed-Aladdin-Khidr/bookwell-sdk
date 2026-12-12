# AvailabilityApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**cancelSlot**](AvailabilityApi.md#cancelslot) | **DELETE** /clinics/{clinicId}/slots/{slotId} |  |
| [**createSlot**](AvailabilityApi.md#createslot) | **POST** /clinics/{clinicId}/slots |  |
| [**getPublicSlot**](AvailabilityApi.md#getpublicslot) | **GET** /directory/{slug}/availability/{slotId} |  |
| [**listManagedSlots**](AvailabilityApi.md#listmanagedslots) | **GET** /clinics/{clinicId}/slots |  |
| [**listPublicSlots**](AvailabilityApi.md#listpublicslots) | **GET** /directory/{slug}/availability |  |



## cancelSlot

> ManagedSlot cancelSlot(clinicId, slotId)



Owners or the assigned practitioner may withdraw an open upcoming slot. Cancellation is idempotent; a booked slot conflicts and must use appointment cancellation instead. A receptionist or patient cannot withdraw availability. Membership is rechecked in the write.

### Example

```ts
import {
  Configuration,
  AvailabilityApi,
} from '@aladdin/bookwell-client';
import type { CancelSlotRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AvailabilityApi(config);

  const body = {
    // number
    clinicId: 789,
    // string
    slotId: slotId_example,
  } satisfies CancelSlotRequest;

  try {
    const data = await api.cancelSlot(body);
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
| **clinicId** | `number` |  | [Defaults to `undefined`] |
| **slotId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**ManagedSlot**](ManagedSlot.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Cancelled managed slot; no patient data. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createSlot

> ManagedSlot createSlot(clinicId, slotCreate)



An owner may create a slot for a current practitioner in their clinic; a practitioner may create only their own. Receptionists and patients cannot create availability. Starts within the next90days; duration5–180minutes in5minute increments. Overlapping active slots for the same practitioner across clinics conflict atomically. Reusing a requestId returns the original slot if its input matches, otherwise409. Public labels require explicit publication consent.

### Example

```ts
import {
  Configuration,
  AvailabilityApi,
} from '@aladdin/bookwell-client';
import type { CreateSlotRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AvailabilityApi(config);

  const body = {
    // number
    clinicId: 789,
    // SlotCreate
    slotCreate: ...,
  } satisfies CreateSlotRequest;

  try {
    const data = await api.createSlot(body);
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
| **clinicId** | `number` |  | [Defaults to `undefined`] |
| **slotCreate** | [SlotCreate](SlotCreate.md) |  | |

### Return type

[**ManagedSlot**](ManagedSlot.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Created slot or matching idempotent replay. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getPublicSlot

> PublicSlot getPublicSlot(slug, slotId)



Retrieve one current upcoming open slot from its published clinic, including times selected from later availability pages. Allows confirmation after sign-in without trusting labels or timestamps from a URL or scanning arbitrary pages. Same publication/current-practitioner and90day rules as public listing; booked, withdrawn, past, mismatched and private slots are not found. No patient, booking, account or private staff fields are exposed.

### Example

```ts
import {
  Configuration,
  AvailabilityApi,
} from '@aladdin/bookwell-client';
import type { GetPublicSlotRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const api = new AvailabilityApi();

  const body = {
    // string
    slug: slug_example,
    // string
    slotId: slotId_example,
  } satisfies GetPublicSlotRequest;

  try {
    const data = await api.getPublicSlot(body);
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
| **slug** | `string` |  | [Defaults to `undefined`] |
| **slotId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**PublicSlot**](PublicSlot.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Deliberately public slot projection, without creating a Firebase guest identity. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listManagedSlots

> ManagedSlotPage listManagedSlots(clinicId, from, after, limit)



Clinic owners and receptionists see their clinic\&#39;s slots; other practitioners see only their own. Patients and unrelated accounts have no access. Includes cancelled slots for staff visibility.

### Example

```ts
import {
  Configuration,
  AvailabilityApi,
} from '@aladdin/bookwell-client';
import type { ListManagedSlotsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AvailabilityApi(config);

  const body = {
    // number
    clinicId: 789,
    // number | UTC epoch milliseconds; past instants are clamped to now. (optional)
    from: 789,
    // string | Opaque chronological continuation from the preceding page; never a bearer token. (optional)
    after: after_example,
    // number (optional)
    limit: 56,
  } satisfies ListManagedSlotsRequest;

  try {
    const data = await api.listManagedSlots(body);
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
| **clinicId** | `number` |  | [Defaults to `undefined`] |
| **from** | `number` | UTC epoch milliseconds; past instants are clamped to now. | [Optional] [Defaults to `undefined`] |
| **after** | `string` | Opaque chronological continuation from the preceding page; never a bearer token. | [Optional] [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `20`] |

### Return type

[**ManagedSlotPage**](ManagedSlotPage.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Bounded identity-scoped clinic availability. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listPublicSlots

> PublicSlotPage listPublicSlots(slug, from, after, limit)



Upcoming open slots from an explicitly published clinic. Public clinician labels are deliberately supplied by staff; no patient, staff-account or booking identifiers are exposed. An unpublished clinic is not found. Instants are UTC epoch milliseconds, displayed in the clinic timezone.

### Example

```ts
import {
  Configuration,
  AvailabilityApi,
} from '@aladdin/bookwell-client';
import type { ListPublicSlotsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const api = new AvailabilityApi();

  const body = {
    // string
    slug: slug_example,
    // number | UTC epoch milliseconds; past instants are clamped to now. (optional)
    from: 789,
    // string | Opaque chronological continuation from the preceding page; never a bearer token. (optional)
    after: after_example,
    // number (optional)
    limit: 56,
  } satisfies ListPublicSlotsRequest;

  try {
    const data = await api.listPublicSlots(body);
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
| **slug** | `string` |  | [Defaults to `undefined`] |
| **from** | `number` | UTC epoch milliseconds; past instants are clamped to now. | [Optional] [Defaults to `undefined`] |
| **after** | `string` | Opaque chronological continuation from the preceding page; never a bearer token. | [Optional] [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `20`] |

### Return type

[**PublicSlotPage**](PublicSlotPage.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Bounded chronological public availability. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
