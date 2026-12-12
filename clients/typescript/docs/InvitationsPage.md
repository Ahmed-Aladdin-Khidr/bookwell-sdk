
# InvitationsPage


## Properties

Name | Type
------------ | -------------
`invitations` | [Array&lt;StaffInvitation&gt;](StaffInvitation.md)
`nextAfter` | string

## Example

```typescript
import type { InvitationsPage } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "invitations": null,
  "nextAfter": null,
} satisfies InvitationsPage

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InvitationsPage
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
