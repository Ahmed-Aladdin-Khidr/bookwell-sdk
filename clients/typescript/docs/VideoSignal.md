
# VideoSignal


## Properties

Name | Type
------------ | -------------
`id` | number
`clientId` | string
`epoch` | string
`kind` | string
`payload` | string

## Example

```typescript
import type { VideoSignal } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "clientId": null,
  "epoch": null,
  "kind": null,
  "payload": null,
} satisfies VideoSignal

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VideoSignal
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
