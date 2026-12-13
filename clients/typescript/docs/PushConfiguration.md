
# PushConfiguration


## Properties

Name | Type
------------ | -------------
`webAvailable` | boolean
`androidAvailable` | boolean
`vapidPublicKey` | string

## Example

```typescript
import type { PushConfiguration } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "webAvailable": null,
  "androidAvailable": null,
  "vapidPublicKey": null,
} satisfies PushConfiguration

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PushConfiguration
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
