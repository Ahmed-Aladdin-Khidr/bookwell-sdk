
# SlotCreate


## Properties

Name | Type
------------ | -------------
`practitionerId` | number
`publicName` | string
`publicNameAr` | string
`startsAt` | number
`durationMinutes` | number
`kind` | string
`confirmPublic` | boolean
`requestId` | string

## Example

```typescript
import type { SlotCreate } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "practitionerId": null,
  "publicName": null,
  "publicNameAr": null,
  "startsAt": null,
  "durationMinutes": null,
  "kind": null,
  "confirmPublic": null,
  "requestId": null,
} satisfies SlotCreate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SlotCreate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
