
# VideoSession


## Properties

Name | Type
------------ | -------------
`sessionId` | string
`epoch` | string
`state` | string
`participant` | string
`expiresAt` | number
`canAdmit` | boolean
`canSignal` | boolean
`connectivity` | string
`iceServers` | [Array&lt;VideoIceServer&gt;](VideoIceServer.md)
`generatedAt` | number
`refreshAfterSeconds` | number

## Example

```typescript
import type { VideoSession } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "sessionId": null,
  "epoch": null,
  "state": null,
  "participant": null,
  "expiresAt": null,
  "canAdmit": null,
  "canSignal": null,
  "connectivity": null,
  "iceServers": null,
  "generatedAt": null,
  "refreshAfterSeconds": null,
} satisfies VideoSession

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VideoSession
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
