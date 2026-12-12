
# ProfileUpdate


## Properties

Name | Type
------------ | -------------
`name` | string
`phone` | string
`language` | string

## Example

```typescript
import type { ProfileUpdate } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "phone": null,
  "language": null,
} satisfies ProfileUpdate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ProfileUpdate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
