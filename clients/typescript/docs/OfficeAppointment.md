
# OfficeAppointment

Private clinic-owned office/walk-in record. It is not a Firebase user, a patient-owned appointment or a public queue entry.

## Properties

Name | Type
------------ | -------------
`id` | string
`clinicId` | number
`slotId` | string
`source` | string
`contact` | [ClinicPatientContact](ClinicPatientContact.md)
`practitioner` | [AppointmentPractitioner](AppointmentPractitioner.md)
`startsAt` | number
`endsAt` | number
`timezone` | string
`status` | string
`bookingConfirmedAt` | number
`checkedInAt` | number
`queueRank` | number
`canManageConsultation` | boolean
`cancellation` | [ClinicCancellation](ClinicCancellation.md)

## Example

```typescript
import type { OfficeAppointment } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "clinicId": null,
  "slotId": null,
  "source": null,
  "contact": null,
  "practitioner": null,
  "startsAt": null,
  "endsAt": null,
  "timezone": null,
  "status": null,
  "bookingConfirmedAt": null,
  "checkedInAt": null,
  "queueRank": null,
  "canManageConsultation": null,
  "cancellation": null,
} satisfies OfficeAppointment

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as OfficeAppointment
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
