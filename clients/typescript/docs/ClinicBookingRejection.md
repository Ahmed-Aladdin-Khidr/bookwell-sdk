
# ClinicBookingRejection

Explicit clinic rejection/cancellation with manual phone follow-up. No call or SMS is automatically sent; the original booking history is retained.

## Properties

Name | Type
------------ | -------------
`confirmPhoneFollowUp` | boolean
`requestId` | string

## Example

```typescript
import type { ClinicBookingRejection } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "confirmPhoneFollowUp": null,
  "requestId": null,
} satisfies ClinicBookingRejection

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClinicBookingRejection
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
