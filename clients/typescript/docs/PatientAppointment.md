
# PatientAppointment


## Properties

Name | Type
------------ | -------------
`id` | string
`slotId` | string
`clinic` | [AppointmentClinic](AppointmentClinic.md)
`practitioner` | [AppointmentPractitioner](AppointmentPractitioner.md)
`startsAt` | number
`endsAt` | number
`kind` | string
`status` | string
`arrivalRequestedAt` | number
`checkedInAt` | number
`practitionerAvailable` | boolean
`bookingConfirmedAt` | number
`cancellation` | [ClinicCancellation](ClinicCancellation.md)

## Example

```typescript
import type { PatientAppointment } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "slotId": null,
  "clinic": null,
  "practitioner": null,
  "startsAt": null,
  "endsAt": null,
  "kind": null,
  "status": null,
  "arrivalRequestedAt": null,
  "checkedInAt": null,
  "practitionerAvailable": null,
  "bookingConfirmedAt": null,
  "cancellation": null,
} satisfies PatientAppointment

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PatientAppointment
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
