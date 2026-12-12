
# NotificationPage


## Properties

Name | Type
------------ | -------------
`notifications` | [Array&lt;InboxNotification&gt;](InboxNotification.md)
`unreadCount` | number
`nextAfter` | string
`generatedAt` | number
`refreshAfterSeconds` | number

## Example

```typescript
import type { NotificationPage } from '@aladdin/bookwell-client'

// TODO: Update the object below with actual values
const example = {
  "notifications": null,
  "unreadCount": null,
  "nextAfter": null,
  "generatedAt": null,
  "refreshAfterSeconds": null,
} satisfies NotificationPage

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as NotificationPage
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)
