# AnalyticsApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**submitEvents**](AnalyticsApi.md#submitevents) | **POST** /events |  |



## submitEvents

> EventsAccepted submitEvents(usageBatch)



Send a bounded categorical batch. No personal or clinical content is accepted. Clients honor tracking opt-out before collection. Retries reuse event IDs.

### Example

```ts
import {
  Configuration,
  AnalyticsApi,
} from '@aladdin/bookwell-client';
import type { SubmitEventsRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const api = new AnalyticsApi();

  const body = {
    // UsageBatch
    usageBatch: ...,
  } satisfies SubmitEventsRequest;

  try {
    const data = await api.submitEvents(body);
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
| **usageBatch** | [UsageBatch](UsageBatch.md) |  | |

### Return type

[**EventsAccepted**](EventsAccepted.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **202** | Batch accepted for idempotent storage. |  -  |
| **204** | Do Not Track request honored; no collection. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
