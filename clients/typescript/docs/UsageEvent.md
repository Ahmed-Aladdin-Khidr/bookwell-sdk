
# UsageEvent


## Properties

Name | Type
------------ | -------------
`id` | string
`session` | string
`event` | string
`screen` | string
`outcome` | string
`duration` | number
`platform` | string
`device` | string
`language` | string
`mode` | string
`action` | string
`step` | number
`campaign` | string

## Example

```typescript
import type { UsageEvent } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "session": null,
  "event": null,
  "screen": null,
  "outcome": null,
  "duration": null,
  "platform": null,
  "device": null,
  "language": null,
  "mode": null,
  "action": null,
  "step": null,
  "campaign": null,
} satisfies UsageEvent

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UsageEvent
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
