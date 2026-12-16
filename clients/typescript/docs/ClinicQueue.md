
# ClinicQueue


## Properties

Name | Type
------------ | -------------
`clinicDay` | string
`waiting` | number
`inConsultation` | number
`generatedAt` | number
`refreshAfterSeconds` | number
`policy` | string

## Example

```typescript
import type { ClinicQueue } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "clinicDay": null,
  "waiting": null,
  "inConsultation": null,
  "generatedAt": null,
  "refreshAfterSeconds": null,
  "policy": null,
} satisfies ClinicQueue

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClinicQueue
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
