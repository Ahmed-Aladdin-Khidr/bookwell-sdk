
# ClinicQueueUpdate

Current owner only. Arrival policy follows physical check-in; managed policy permits office staff to choose the next confirmed-present patient. Existing consultations are never interrupted.

## Properties

Name | Type
------------ | -------------
`policy` | string
`expectedRevision` | number
`requestId` | string

## Example

```typescript
import type { ClinicQueueUpdate } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "policy": null,
  "expectedRevision": null,
  "requestId": null,
} satisfies ClinicQueueUpdate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClinicQueueUpdate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
