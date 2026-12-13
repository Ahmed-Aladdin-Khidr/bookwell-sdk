
# WebPushRegistration


## Properties

Name | Type
------------ | -------------
`installationId` | string
`requestId` | string
`expectedVersion` | number
`confirmPermission` | boolean
`language` | string
`endpoint` | string
`p256dh` | string
`auth` | string

## Example

```typescript
import type { WebPushRegistration } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "installationId": null,
  "requestId": null,
  "expectedVersion": null,
  "confirmPermission": null,
  "language": null,
  "endpoint": null,
  "p256dh": null,
  "auth": null,
} satisfies WebPushRegistration

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WebPushRegistration
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
