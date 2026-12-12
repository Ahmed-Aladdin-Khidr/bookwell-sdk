
# DirectorySettings


## Properties

Name | Type
------------ | -------------
`published` | boolean
`profile` | [DirectoryProfile](DirectoryProfile.md)

## Example

```typescript
import type { DirectorySettings } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "published": null,
  "profile": null,
} satisfies DirectorySettings

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as DirectorySettings
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
