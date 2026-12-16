
# OfficeAppointmentCreate

Owner/office-assistant intake only. A true presence assertion also confirms the appointment. No Firebase account is created for a walk-in; an unverified phone never links to a global account.

## Properties

Name | Type
------------ | -------------
`slotId` | string
`contact` | [ClinicPatientContact](ClinicPatientContact.md)
`confirmBooking` | boolean
`confirmPresent` | boolean
`requestId` | string
`replacement` | [ClinicSlotReplacement](ClinicSlotReplacement.md)

## Example

```typescript
import type { OfficeAppointmentCreate } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "slotId": null,
  "contact": null,
  "confirmBooking": null,
  "confirmPresent": null,
  "requestId": null,
  "replacement": null,
} satisfies OfficeAppointmentCreate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OfficeAppointmentCreate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
