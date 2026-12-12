
# PublicClinicSummary


## Properties

Name | Type
------------ | -------------
`clinicId` | number
`slug` | string
`name` | string
`nameAr` | string
`specialty` | string
`specialtyAr` | string
`location` | string
`locationAr` | string

## Example

```typescript
import type { PublicClinicSummary } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "clinicId": null,
  "slug": null,
  "name": null,
  "nameAr": null,
  "specialty": null,
  "specialtyAr": null,
  "location": null,
  "locationAr": null,
} satisfies PublicClinicSummary

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PublicClinicSummary
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
