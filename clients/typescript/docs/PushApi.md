# PushApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**disableMyPushInstallation**](PushApi.md#disablemypushinstallation) | **DELETE** /me/push/installations/{installationId} |  |
| [**getMyPushInstallation**](PushApi.md#getmypushinstallation) | **GET** /me/push/installations/{installationId} |  |
| [**getPushConfiguration**](PushApi.md#getpushconfiguration) | **GET** /me/push/configuration |  |
| [**registerAndroidPush**](PushApi.md#registerandroidpush) | **POST** /me/push/android |  |
| [**registerWebPush**](PushApi.md#registerwebpush) | **POST** /me/push/web |  |
| [**testMyPushInstallation**](PushApi.md#testmypushinstallation) | **POST** /me/push/installations/{installationId}/test |  |



## disableMyPushInstallation

> PushInstallation disableMyPushInstallation(installationId, pushDisable)



Disable using a version-bound explicit command. Clients also remove their OS subscription/token on logout.

### Example

```ts
import {
  Configuration,
  PushApi,
} from '@aladdin/bookwell-client';
import type { DisableMyPushInstallationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PushApi(config);

  const body = {
    // string
    installationId: installationId_example,
    // PushDisable
    pushDisable: ...,
  } satisfies DisableMyPushInstallationRequest;

  try {
    const data = await api.disableMyPushInstallation(body);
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
| **installationId** | `string` |  | [Defaults to `undefined`] |
| **pushDisable** | [PushDisable](PushDisable.md) |  | |

### Return type

[**PushInstallation**](PushInstallation.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current private projection; no token, endpoint or patient details. |  -  |
| **401** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **403** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **404** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **409** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **429** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **503** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getMyPushInstallation

> PushInstallation getMyPushInstallation(installationId)



Read only this identity-scoped installation projection.

### Example

```ts
import {
  Configuration,
  PushApi,
} from '@aladdin/bookwell-client';
import type { GetMyPushInstallationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PushApi(config);

  const body = {
    // string
    installationId: installationId_example,
  } satisfies GetMyPushInstallationRequest;

  try {
    const data = await api.getMyPushInstallation(body);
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
| **installationId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**PushInstallation**](PushInstallation.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current private projection; no token, endpoint or patient details. |  -  |
| **401** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **403** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **404** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **409** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **429** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **503** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getPushConfiguration

> PushConfiguration getPushConfiguration()



Read supported push capabilities; no private provider credentials are returned.

### Example

```ts
import {
  Configuration,
  PushApi,
} from '@aladdin/bookwell-client';
import type { GetPushConfigurationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PushApi(config);

  try {
    const data = await api.getPushConfiguration();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**PushConfiguration**](PushConfiguration.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current private projection; no token, endpoint or patient details. |  -  |
| **401** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **403** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **404** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **409** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **429** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **503** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## registerAndroidPush

> PushInstallation registerAndroidPush(androidPushRegistration)



Register a native Android delivery token after permission; no public iOS native delivery is implied.

### Example

```ts
import {
  Configuration,
  PushApi,
} from '@aladdin/bookwell-client';
import type { RegisterAndroidPushRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PushApi(config);

  const body = {
    // AndroidPushRegistration
    androidPushRegistration: ...,
  } satisfies RegisterAndroidPushRequest;

  try {
    const data = await api.registerAndroidPush(body);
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
| **androidPushRegistration** | [AndroidPushRegistration](AndroidPushRegistration.md) |  | |

### Return type

[**PushInstallation**](PushInstallation.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current private projection; no token, endpoint or patient details. |  -  |
| **401** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **403** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **404** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **409** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **429** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **503** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## registerWebPush

> PushInstallation registerWebPush(webPushRegistration)



Register after explicit OS/browser notification permission. Encrypted delivery keys remain server-side.

### Example

```ts
import {
  Configuration,
  PushApi,
} from '@aladdin/bookwell-client';
import type { RegisterWebPushRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PushApi(config);

  const body = {
    // WebPushRegistration
    webPushRegistration: ...,
  } satisfies RegisterWebPushRequest;

  try {
    const data = await api.registerWebPush(body);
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
| **webPushRegistration** | [WebPushRegistration](WebPushRegistration.md) |  | |

### Return type

[**PushInstallation**](PushInstallation.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current private projection; no token, endpoint or patient details. |  -  |
| **401** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **403** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **404** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **409** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **429** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **503** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## testMyPushInstallation

> PushTestReceipt testMyPushInstallation(installationId, pushTest)



Queue one rate-limited generic self-test; queued does not mean delivered.

### Example

```ts
import {
  Configuration,
  PushApi,
} from '@aladdin/bookwell-client';
import type { TestMyPushInstallationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new PushApi(config);

  const body = {
    // string
    installationId: installationId_example,
    // PushTest
    pushTest: ...,
  } satisfies TestMyPushInstallationRequest;

  try {
    const data = await api.testMyPushInstallation(body);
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
| **installationId** | `string` |  | [Defaults to `undefined`] |
| **pushTest** | [PushTest](PushTest.md) |  | |

### Return type

[**PushTestReceipt**](PushTestReceipt.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Current private projection; no token, endpoint or patient details. |  -  |
| **401** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **403** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **404** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **409** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **429** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |
| **503** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
