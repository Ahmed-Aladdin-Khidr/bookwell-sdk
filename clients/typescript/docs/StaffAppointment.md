
# StaffAppointment


## Properties

Name | Type
------------ | -------------
`appointment` | [PatientAppointment](PatientAppointment.md)
`patient` | [AppointmentPatientContact](AppointmentPatientContact.md)
`canManageConsultation` | boolean
`canConfirmBooking` | boolean
`canRejectBooking` | boolean
`queueRank` | number

## Example

```typescript
import type { StaffAppointment } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "appointment": null,
  "patient": null,
  "canManageConsultation": null,
  "canConfirmBooking": null,
  "canRejectBooking": null,
  "queueRank": null,
} satisfies StaffAppointment

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as StaffAppointment
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
