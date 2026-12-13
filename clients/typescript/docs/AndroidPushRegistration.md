
# AndroidPushRegistration


## Properties

Name | Type
------------ | -------------
`installationId` | string
`requestId` | string
`expectedVersion` | number
`confirmPermission` | boolean
`language` | string
`token` | string

## Example

```typescript
import type { AndroidPushRegistration } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "installationId": null,
  "requestId": null,
  "expectedVersion": null,
  "confirmPermission": null,
  "language": null,
  "token": null,
} satisfies AndroidPushRegistration

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AndroidPushRegistration
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
