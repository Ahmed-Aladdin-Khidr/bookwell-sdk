
# DirectoryProfile


## Properties

Name | Type
------------ | -------------
`name` | string
`nameAr` | string
`specialty` | string
`specialtyAr` | string
`location` | string
`locationAr` | string
`description` | string
`descriptionAr` | string
`publicPhone` | string
`additionalPublicPhones` | Set&lt;string&gt;
`publicEmail` | string

## Example

```typescript
import type { DirectoryProfile } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "nameAr": null,
  "specialty": null,
  "specialtyAr": null,
  "location": null,
  "locationAr": null,
  "description": null,
  "descriptionAr": null,
  "publicPhone": null,
  "additionalPublicPhones": null,
  "publicEmail": null,
} satisfies DirectoryProfile

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as DirectoryProfile
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
