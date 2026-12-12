
# StaffClinicQueue


## Properties

Name | Type
------------ | -------------
`queue` | [ClinicQueue](ClinicQueue.md)
`arrivalRequests` | number
`appointments` | [Array&lt;StaffAppointment&gt;](StaffAppointment.md)
`nextAfter` | string

## Example

```typescript
import type { StaffClinicQueue } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "queue": null,
  "arrivalRequests": null,
  "appointments": null,
  "nextAfter": null,
} satisfies StaffClinicQueue

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as StaffClinicQueue
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
