
# ClinicQueueSettings


## Properties

Name | Type
------------ | -------------
`policy` | string
`revision` | number
`canEdit` | boolean

## Example

```typescript
import type { ClinicQueueSettings } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "policy": null,
  "revision": null,
  "canEdit": null,
} satisfies ClinicQueueSettings

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClinicQueueSettings
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
