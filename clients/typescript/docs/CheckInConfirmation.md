
# CheckInConfirmation

Current owner/office assistant matches the phone supplied at reception and asserts physical presence. Also confirms the booking if not already confirmed; no pre-visit confirmation or phone OTP prerequisite.

## Properties

Name | Type
------------ | -------------
`confirmPresent` | boolean
`patientPhone` | string
`patientName` | string

## Example

```typescript
import type { CheckInConfirmation } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "confirmPresent": null,
  "patientPhone": null,
  "patientName": null,
} satisfies CheckInConfirmation

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CheckInConfirmation
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
