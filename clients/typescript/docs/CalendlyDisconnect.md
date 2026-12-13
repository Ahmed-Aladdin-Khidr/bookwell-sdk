
# CalendlyDisconnect


## Properties

Name | Type
------------ | -------------
`confirmDisconnect` | boolean
`expectedVersion` | number
`requestId` | string

## Example

```typescript
import type { CalendlyDisconnect } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "confirmDisconnect": null,
  "expectedVersion": null,
  "requestId": null,
} satisfies CalendlyDisconnect

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CalendlyDisconnect
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
