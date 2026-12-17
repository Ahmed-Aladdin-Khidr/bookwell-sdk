
# AppointmentCreate

Reserves the time immediately for the authenticated patient with the exact reviewed clinic contact snapshot. Office booking confirmation and physical arrival are separate; no contact field is sent to AI.

## Properties

Name | Type
------------ | -------------
`slotId` | string
`confirmClinicAccess` | boolean
`requestId` | string
`patientName` | string
`patientPhone` | string

## Example

```typescript
import type { AppointmentCreate } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "slotId": null,
  "confirmClinicAccess": null,
  "requestId": null,
  "patientName": null,
  "patientPhone": null,
} satisfies AppointmentCreate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AppointmentCreate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
