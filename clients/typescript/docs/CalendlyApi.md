# CalendlyApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**beginCalendlyAuthorization**](CalendlyApi.md#begincalendlyauthorization) | **POST** /clinics/{clinicId}/integrations/calendly/authorize |  |
| [**completeCalendlyAuthorization**](CalendlyApi.md#completecalendlyauthorization) | **POST** /clinics/{clinicId}/integrations/calendly/complete |  |
| [**disconnectCalendly**](CalendlyApi.md#disconnectcalendly) | **DELETE** /clinics/{clinicId}/integrations/calendly |  |
| [**getCalendlyConnection**](CalendlyApi.md#getcalendlyconnection) | **GET** /clinics/{clinicId}/integrations/calendly |  |
| [**receiveCalendlyBrowserCallback**](CalendlyApi.md#receivecalendlybrowsercallback) | **GET** /integrations/calendly/callback |  |



## beginCalendlyAuthorization

> CalendlyAuthorization beginCalendlyAuthorization(clinicId, calendlyConnectStart)



Fresh Firebase verification and current clinician membership required. This endpoint alone allows exact-origin credentialed CORS for its short-lived HttpOnly browser binding; general account routes remain bearer-only. No patient information is shared.

### Example

```ts
import {
  Configuration,
  CalendlyApi,
} from '@aladdin/bookwell-client';
import type { BeginCalendlyAuthorizationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new CalendlyApi(config);

  const body = {
    // number
    clinicId: 789,
    // CalendlyConnectStart
    calendlyConnectStart: ...,
  } satisfies BeginCalendlyAuthorizationRequest;

  try {
    const data = await api.beginCalendlyAuthorization(body);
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
| **calendlyConnectStart** | [CalendlyConnectStart](CalendlyConnectStart.md) |  | |

### Return type

[**CalendlyAuthorization**](CalendlyAuthorization.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Fixed-provider PKCE authorization URL and expiry; never log or track the URL/state. |  * Set-Cookie - Host-only Secure HttpOnly SameSite&#x3D;Lax browser binding, maximum ten minutes; no Firebase credential is stored in it. <br>  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## completeCalendlyAuthorization

> CalendlyConnection completeCalendlyAuthorization(clinicId, calendlyConnectComplete)



After the browser callback, fresh bearer authentication and explicit confirmation complete the same clinician/clinic attempt exactly once. Provider exchange uses server-held encrypted code/verifier; none is accepted from client fields.

### Example

```ts
import {
  Configuration,
  CalendlyApi,
} from '@aladdin/bookwell-client';
import type { CompleteCalendlyAuthorizationRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new CalendlyApi(config);

  const body = {
    // number
    clinicId: 789,
    // CalendlyConnectComplete
    calendlyConnectComplete: ...,
  } satisfies CompleteCalendlyAuthorizationRequest;

  try {
    const data = await api.completeCalendlyAuthorization(body);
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
| **calendlyConnectComplete** | [CalendlyConnectComplete](CalendlyConnectComplete.md) |  | |

### Return type

[**CalendlyConnection**](CalendlyConnection.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Private current clinician connection state. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## disconnectCalendly

> CalendlyConnection disconnectCalendly(clinicId, calendlyDisconnect)



Explicitly disable this clinician connection locally before provider revocation. A pending upstream revocation must never permit new sync work.

### Example

```ts
import {
  Configuration,
  CalendlyApi,
} from '@aladdin/bookwell-client';
import type { DisconnectCalendlyRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new CalendlyApi(config);

  const body = {
    // number
    clinicId: 789,
    // CalendlyDisconnect
    calendlyDisconnect: ...,
  } satisfies DisconnectCalendlyRequest;

  try {
    const data = await api.disconnectCalendly(body);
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
| **calendlyDisconnect** | [CalendlyDisconnect](CalendlyDisconnect.md) |  | |

### Return type

[**CalendlyConnection**](CalendlyConnection.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Private current clinician connection state; revocationPending is honest about provider cleanup. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getCalendlyConnection

> CalendlyConnection getCalendlyConnection(clinicId)



Current practitioner only; ownership or reception rights do not grant another clinician connection access. Provider tokens, state and codes never appear in this projection.

### Example

```ts
import {
  Configuration,
  CalendlyApi,
} from '@aladdin/bookwell-client';
import type { GetCalendlyConnectionRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new CalendlyApi(config);

  const body = {
    // number
    clinicId: 789,
  } satisfies GetCalendlyConnectionRequest;

  try {
    const data = await api.getCalendlyConnection(body);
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

### Return type

[**CalendlyConnection**](CalendlyConnection.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Private current clinician connection state. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## receiveCalendlyBrowserCallback

> ApiError receiveCalendlyBrowserCallback(state, code, error)



Provider browser navigation only, never a client SDK login operation. State and HttpOnly browser binding must both match; stage the code encrypted and redirect to the fixed app without codes/state/identifiers. State alone never grants Firebase identity or a connected account. The freshly bearer-authenticated completion endpoint remains required.

### Example

```ts
import {
  Configuration,
  CalendlyApi,
} from '@aladdin/bookwell-client';
import type { ReceiveCalendlyBrowserCallbackRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // To configure API key authorization: CalendlyBrowserBinding
    apiKey: "YOUR API KEY",
  });
  const api = new CalendlyApi(config);

  const body = {
    // string
    state: state_example,
    // string (optional)
    code: code_example,
    // string (optional)
    error: error_example,
  } satisfies ReceiveCalendlyBrowserCallbackRequest;

  try {
    const data = await api.receiveCalendlyBrowserCallback(body);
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
| **state** | `string` |  | [Defaults to `undefined`] |
| **code** | `string` |  | [Optional] [Defaults to `undefined`] |
| **error** | `string` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**ApiError**](ApiError.md)

### Authorization

[CalendlyBrowserBinding](../README.md#CalendlyBrowserBinding)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **303** | Fixed branded app return only; private/no-store/no-referrer. No code exchange or connection is claimed by this redirect. |  * Location -  <br>  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
