
# StaffPage


## Properties

Name | Type
------------ | -------------
`members` | [Array&lt;StaffMember&gt;](StaffMember.md)
`nextAfter` | number

## Example

```typescript
import type { StaffPage } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "members": null,
  "nextAfter": null,
} satisfies StaffPage

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as StaffPage
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
