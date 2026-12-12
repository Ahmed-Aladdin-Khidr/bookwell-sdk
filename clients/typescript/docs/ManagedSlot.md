
# ManagedSlot


## Properties

Name | Type
------------ | -------------
`id` | string
`publicName` | string
`publicNameAr` | string
`startsAt` | number
`endsAt` | number
`kind` | string
`practitionerId` | number
`status` | string

## Example

```typescript
import type { ManagedSlot } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "publicName": null,
  "publicNameAr": null,
  "startsAt": null,
  "endsAt": null,
  "kind": null,
  "practitionerId": null,
  "status": null,
} satisfies ManagedSlot

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ManagedSlot
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
