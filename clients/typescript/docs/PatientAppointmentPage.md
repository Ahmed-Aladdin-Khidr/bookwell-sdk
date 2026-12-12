
# PatientAppointmentPage


## Properties

Name | Type
------------ | -------------
`appointments` | [Array&lt;PatientAppointment&gt;](PatientAppointment.md)
`nextAfter` | string

## Example

```typescript
import type { PatientAppointmentPage } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "appointments": null,
  "nextAfter": null,
} satisfies PatientAppointmentPage

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PatientAppointmentPage
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
