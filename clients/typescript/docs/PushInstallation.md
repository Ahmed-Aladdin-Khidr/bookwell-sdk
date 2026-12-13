
# PushInstallation


## Properties

Name | Type
------------ | -------------
`installationId` | string
`version` | number
`enabled` | boolean
`transport` | string
`language` | string
`updatedAt` | number

## Example

```typescript
import type { PushInstallation } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "installationId": null,
  "version": null,
  "enabled": null,
  "transport": null,
  "language": null,
  "updatedAt": null,
} satisfies PushInstallation

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PushInstallation
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
