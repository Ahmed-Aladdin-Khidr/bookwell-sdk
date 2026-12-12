
# ClinicMembership


## Properties

Name | Type
------------ | -------------
`clinicId` | number
`name` | string
`slug` | string
`timezone` | string
`role` | string
`isOwner` | boolean

## Example

```typescript
import type { ClinicMembership } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "clinicId": null,
  "name": null,
  "slug": null,
  "timezone": Africa/Cairo,
  "role": null,
  "isOwner": null,
} satisfies ClinicMembership

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClinicMembership
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
