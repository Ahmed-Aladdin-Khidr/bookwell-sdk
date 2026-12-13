
# InboxNotification

Recipient-private current-care update. Video requests notify only the currently assigned clinician; video admission notifies only the patient. Delivery and navigation must reauthorize current access. Each accepted video session may create its own request/admission event; retries never duplicate it. Notifications do not grant media consent, start devices or expose signaling, join links or recordings.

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
