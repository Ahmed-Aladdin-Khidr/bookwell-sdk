
# PlatformClinicPage


## Properties

Name | Type
------------ | -------------
`clinics` | [Array&lt;PlatformClinic&gt;](PlatformClinic.md)
`nextAfter` | number

## Example

```typescript
import type { PlatformClinicPage } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "clinics": null,
  "nextAfter": null,
} satisfies PlatformClinicPage

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PlatformClinicPage
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
