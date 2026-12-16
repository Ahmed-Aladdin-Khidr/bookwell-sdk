
# AppointmentCreate


## Properties

Name | Type
------------ | -------------
`slotId` | string
`confirmClinicAccess` | boolean
`confirmClinicApproval` | boolean
`patientPhone` | string
`patientName` | string
`requestId` | string

## Example

```typescript
import type { AppointmentCreate } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "slotId": null,
  "confirmClinicAccess": null,
  "confirmClinicApproval": null,
  "patientPhone": null,
  "patientName": null,
  "requestId": null,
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
