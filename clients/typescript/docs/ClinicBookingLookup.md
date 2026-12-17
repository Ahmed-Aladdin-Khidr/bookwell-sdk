
# ClinicBookingLookup

Current-clinic, staff-authorized active bookings only. Exact contact lookup is in the POST body, never URLs or analytics.

## Properties

Name | Type
------------ | -------------
`appointments` | [Array&lt;StaffAppointment&gt;](StaffAppointment.md)
`officeAppointments` | [Array&lt;OfficeAppointment&gt;](OfficeAppointment.md)
`truncated` | boolean

## Example

```typescript
import type { ClinicBookingLookup } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "appointments": null,
  "officeAppointments": null,
  "truncated": null,
} satisfies ClinicBookingLookup

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClinicBookingLookup
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
