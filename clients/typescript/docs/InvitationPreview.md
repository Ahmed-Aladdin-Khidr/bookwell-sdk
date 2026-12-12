
# InvitationPreview


## Properties

Name | Type
------------ | -------------
`clinicId` | number
`clinicName` | string
`role` | string
`expiresAt` | number
`status` | string

## Example

```typescript
import type { InvitationPreview } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "clinicId": null,
  "clinicName": null,
  "role": null,
  "expiresAt": null,
  "status": null,
} satisfies InvitationPreview

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InvitationPreview
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
