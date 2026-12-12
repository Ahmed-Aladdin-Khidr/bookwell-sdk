
# DirectoryUpdate


## Properties

Name | Type
------------ | -------------
`published` | boolean
`profile` | [DirectoryProfile](DirectoryProfile.md)
`confirmPublic` | boolean

## Example

```typescript
import type { DirectoryUpdate } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "published": null,
  "profile": null,
  "confirmPublic": null,
} satisfies DirectoryUpdate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as DirectoryUpdate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
