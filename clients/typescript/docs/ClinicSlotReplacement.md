
# ClinicSlotReplacement

Explicitly replace one unarrived reservation in the same clinic and slot. Never replace a checked-in/in-consultation patient or silently delete the old record.

## Properties

Name | Type
------------ | -------------
`source` | string
`appointmentId` | string
`confirmReplacement` | boolean
`confirmPhoneFollowUp` | boolean

## Example

```typescript
import type { ClinicSlotReplacement } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "source": null,
  "appointmentId": null,
  "confirmReplacement": null,
  "confirmPhoneFollowUp": null,
} satisfies ClinicSlotReplacement

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClinicSlotReplacement
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
