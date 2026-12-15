
# AiBridgeRequest


## Properties

Name | Type
------------ | -------------
`version` | number
`requestId` | string
`contextDigest` | string
`disclosureId` | string
`language` | string
`message` | string
`allowedTools` | Set&lt;string&gt;
`choices` | [Array&lt;AiBridgeRequestChoicesInner&gt;](AiBridgeRequestChoicesInner.md)
`disclosureDigest` | string

## Example

```typescript
import type { AiBridgeRequest } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "version": null,
  "requestId": null,
  "contextDigest": null,
  "disclosureId": null,
  "language": null,
  "message": null,
  "allowedTools": null,
  "choices": null,
  "disclosureDigest": null,
} satisfies AiBridgeRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AiBridgeRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
