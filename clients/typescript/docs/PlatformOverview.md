
# PlatformOverview


## Properties

Name | Type
------------ | -------------
`registeredAccounts` | number
`clinics` | number
`publishedClinics` | number
`pausedClinics` | number
`scheduledAppointments` | number
`checkedInAppointments` | number
`usageEventsLast24Hours` | number
`generatedAt` | number

## Example

```typescript
import type { PlatformOverview } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "registeredAccounts": null,
  "clinics": null,
  "publishedClinics": null,
  "pausedClinics": null,
  "scheduledAppointments": null,
  "checkedInAppointments": null,
  "usageEventsLast24Hours": null,
  "generatedAt": null,
} satisfies PlatformOverview

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as PlatformOverview
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
