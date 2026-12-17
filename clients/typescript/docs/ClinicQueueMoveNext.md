
# ClinicQueueMoveNext

Owner/office-assistant action for a confirmed-present waiting patient only, under managed policy. Stale revisions fail for fresh review.

## Properties

Name | Type
------------ | -------------
`source` | string
`appointmentId` | string
`expectedRevision` | number
`requestId` | string

## Example

```typescript
import type { ClinicQueueMoveNext } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "source": null,
  "appointmentId": null,
  "expectedRevision": null,
  "requestId": null,
} satisfies ClinicQueueMoveNext

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClinicQueueMoveNext
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
