
# InboxNotification


## Properties

Name | Type
------------ | -------------
`id` | number
`kind` | string
`occurredAt` | number
`readAt` | number
`clinic` | [NotificationClinic](NotificationClinic.md)
`appointmentId` | string

## Example

```typescript
import type { InboxNotification } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "kind": null,
  "occurredAt": null,
  "readAt": null,
  "clinic": null,
  "appointmentId": null,
} satisfies InboxNotification

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as InboxNotification
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
