
# CalendlyConnection


## Properties

Name | Type
------------ | -------------
`status` | string
`version` | number
`providerName` | string
`providerEmail` | string
`connectedAt` | number
`authorizationExpiresAt` | number
`revocationPending` | boolean

## Example

```typescript
import type { CalendlyConnection } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "status": null,
  "version": null,
  "providerName": null,
  "providerEmail": null,
  "connectedAt": null,
  "authorizationExpiresAt": null,
  "revocationPending": null,
} satisfies CalendlyConnection

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CalendlyConnection
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
