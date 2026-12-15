
# AiProviderDisclosure


## Properties

Name | Type
------------ | -------------
`id` | string
`providerName` | string
`modelName` | string
`mode` | string
`dataSummary` | string
`retentionSummary` | string
`trainingSummary` | string
`processingSummary` | string
`policyUrls` | Set&lt;string&gt;
`checkedAt` | string

## Example

```typescript
import type { AiProviderDisclosure } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "providerName": null,
  "modelName": null,
  "mode": null,
  "dataSummary": null,
  "retentionSummary": null,
  "trainingSummary": null,
  "processingSummary": null,
  "policyUrls": null,
  "checkedAt": null,
} satisfies AiProviderDisclosure

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AiProviderDisclosure
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
