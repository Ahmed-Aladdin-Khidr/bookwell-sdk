
# PlatformClinic


## Properties

Name | Type
------------ | -------------
`clinicId` | number
`name` | string
`slug` | string
`timezone` | string
`published` | boolean
`moderationStatus` | string
`moderationVersion` | number

## Example

```typescript
import type { PlatformClinic } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "clinicId": null,
  "name": null,
  "slug": null,
  "timezone": null,
  "published": null,
  "moderationStatus": null,
  "moderationVersion": null,
} satisfies PlatformClinic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PlatformClinic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
