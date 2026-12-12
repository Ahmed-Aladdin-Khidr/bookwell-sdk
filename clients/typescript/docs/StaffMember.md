
# StaffMember


## Properties

Name | Type
------------ | -------------
`accountId` | number
`name` | string
`email` | string
`role` | string
`isOwner` | boolean

## Example

```typescript
import type { StaffMember } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "accountId": null,
  "name": null,
  "email": null,
  "role": null,
  "isOwner": null,
} satisfies StaffMember

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as StaffMember
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
