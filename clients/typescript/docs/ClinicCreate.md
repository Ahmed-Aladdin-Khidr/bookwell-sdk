
# ClinicCreate


## Properties

Name | Type
------------ | -------------
`name` | string
`timezone` | string
`requestId` | string

## Example

```typescript
import type { ClinicCreate } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "timezone": Africa/Cairo,
  "requestId": null,
} satisfies ClinicCreate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as ClinicCreate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
