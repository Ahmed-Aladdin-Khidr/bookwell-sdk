
# AppointmentClinic

Deliberate public contact/location snapshot at booking, never the private workspace/account profile.

## Properties

Name | Type
------------ | -------------
`clinicId` | number
`slug` | string
`name` | string
`nameAr` | string
`location` | string
`locationAr` | string
`publicPhone` | string
`additionalPublicPhones` | Set&lt;string&gt;
`publicEmail` | string
`timezone` | string

## Example

```typescript
import type { AppointmentClinic } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "clinicId": null,
  "slug": null,
  "name": null,
  "nameAr": null,
  "location": null,
  "locationAr": null,
  "publicPhone": null,
  "additionalPublicPhones": null,
  "publicEmail": null,
  "timezone": null,
} satisfies AppointmentClinic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AppointmentClinic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
