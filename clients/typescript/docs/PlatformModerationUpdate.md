
# PlatformModerationUpdate


## Properties

Name | Type
------------ | -------------
`status` | string
`reason` | string
`expectedVersion` | number
`requestId` | string

## Example

```typescript
import type { PlatformModerationUpdate } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "status": null,
  "reason": null,
  "expectedVersion": null,
  "requestId": null,
} satisfies PlatformModerationUpdate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PlatformModerationUpdate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
