# ClinicsApi

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**createClinic**](ClinicsApi.md#createclinic) | **POST** /clinics |  |



## createClinic

> ClinicMembership createClinic(clinicCreate)



### Example

```ts
import {
  Configuration,
  ClinicsApi,
} from '@aladdin/bookwell-client';
import type { CreateClinicRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new ClinicsApi(config);

  const body = {
    // ClinicCreate
    clinicCreate: ...,
  } satisfies CreateClinicRequest;

  try {
    const data = await api.createClinic(body);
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
| **clinicCreate** | [ClinicCreate](ClinicCreate.md) |  | |

### Return type

[**ClinicMembership**](ClinicMembership.md)

### Authorization

[FirebaseBearer](../README.md#FirebaseBearer)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Created or replayed workspace for the same request identifier. |  -  |
| **0** | Safe categorical error without SQL, tokens, credentials or patient details. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
