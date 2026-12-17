# @aladdin/bookwell-client@0.19.1

A TypeScript SDK client for the api.booking.aladdinpop.com API.

## Usage

First, install the SDK from npm.

```bash
npm install @aladdin/bookwell-client --save
```

Next, try it out.


```ts
import {
  Configuration,
  AccountApi,
} from '@aladdin/bookwell-client';
import type { CreateSessionRequest } from '@aladdin/bookwell-client';

async function example() {
  console.log("🚀 Testing @aladdin/bookwell-client SDK...");
  const config = new Configuration({
    // Configure HTTP bearer authorization: FirebaseBearer
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new AccountApi(config);

  try {
    const data = await api.createSession();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```


## Documentation

### API Endpoints

All URIs are relative to *https://api.booking.aladdinpop.com/v1*

| Class | Method | HTTP request | Description
| ----- | ------ | ------------ | -------------
*AccountApi* | [**createSession**](docs/AccountApi.md#createsession) | **POST** /session |
*AccountApi* | [**getAccount**](docs/AccountApi.md#getaccount) | **GET** /me |
*AccountApi* | [**updateProfile**](docs/AccountApi.md#updateprofile) | **PATCH** /me |
*AnalyticsApi* | [**submitEvents**](docs/AnalyticsApi.md#submitevents) | **POST** /events |
*AppointmentsApi* | [**bookAppointment**](docs/AppointmentsApi.md#bookappointment) | **POST** /appointments |
*AppointmentsApi* | [**cancelMyAppointment**](docs/AppointmentsApi.md#cancelmyappointment) | **DELETE** /me/appointments/{appointmentId} |
*AppointmentsApi* | [**getMyAppointment**](docs/AppointmentsApi.md#getmyappointment) | **GET** /me/appointments/{appointmentId} |
*AppointmentsApi* | [**listMyAppointments**](docs/AppointmentsApi.md#listmyappointments) | **GET** /me/appointments |
*AppointmentsApi* | [**requestAppointmentArrival**](docs/AppointmentsApi.md#requestappointmentarrival) | **POST** /me/appointments/{appointmentId}/arrival |
*AvailabilityApi* | [**cancelSlot**](docs/AvailabilityApi.md#cancelslot) | **DELETE** /clinics/{clinicId}/slots/{slotId} |
*AvailabilityApi* | [**createSlot**](docs/AvailabilityApi.md#createslot) | **POST** /clinics/{clinicId}/slots |
*AvailabilityApi* | [**getPublicSlot**](docs/AvailabilityApi.md#getpublicslot) | **GET** /directory/{slug}/availability/{slotId} |
*AvailabilityApi* | [**listManagedSlots**](docs/AvailabilityApi.md#listmanagedslots) | **GET** /clinics/{clinicId}/slots |
*AvailabilityApi* | [**listPublicSlots**](docs/AvailabilityApi.md#listpublicslots) | **GET** /directory/{slug}/availability |
*CalendlyApi* | [**beginCalendlyAuthorization**](docs/CalendlyApi.md#begincalendlyauthorization) | **POST** /clinics/{clinicId}/integrations/calendly/authorize |
*CalendlyApi* | [**completeCalendlyAuthorization**](docs/CalendlyApi.md#completecalendlyauthorization) | **POST** /clinics/{clinicId}/integrations/calendly/complete |
*CalendlyApi* | [**disconnectCalendly**](docs/CalendlyApi.md#disconnectcalendly) | **DELETE** /clinics/{clinicId}/integrations/calendly |
*CalendlyApi* | [**getCalendlyConnection**](docs/CalendlyApi.md#getcalendlyconnection) | **GET** /clinics/{clinicId}/integrations/calendly |
*CalendlyApi* | [**receiveCalendlyBrowserCallback**](docs/CalendlyApi.md#receivecalendlybrowsercallback) | **GET** /integrations/calendly/callback |
*ClinicsApi* | [**createClinic**](docs/ClinicsApi.md#createclinic) | **POST** /clinics |
*ConsultationsApi* | [**completeClinicConsultation**](docs/ConsultationsApi.md#completeclinicconsultation) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/consultation/complete |
*ConsultationsApi* | [**startClinicConsultation**](docs/ConsultationsApi.md#startclinicconsultation) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/consultation/start |
*DirectoryApi* | [**getClinicDirectorySettings**](docs/DirectoryApi.md#getclinicdirectorysettings) | **GET** /clinics/{clinicId}/directory |
*DirectoryApi* | [**getPublicClinic**](docs/DirectoryApi.md#getpublicclinic) | **GET** /directory/{slug} |
*DirectoryApi* | [**listPublicClinics**](docs/DirectoryApi.md#listpublicclinics) | **GET** /directory |
*DirectoryApi* | [**updateClinicDirectorySettings**](docs/DirectoryApi.md#updateclinicdirectorysettings) | **PATCH** /clinics/{clinicId}/directory |
*NotificationsApi* | [**getMyNotifications**](docs/NotificationsApi.md#getmynotifications) | **GET** /me/notifications |
*NotificationsApi* | [**markMyNotificationRead**](docs/NotificationsApi.md#markmynotificationread) | **POST** /me/notifications/{notificationId}/read |
*OfficeAppointmentsApi* | [**completeOfficeConsultation**](docs/OfficeAppointmentsApi.md#completeofficeconsultation) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/consultation/complete |
*OfficeAppointmentsApi* | [**confirmOfficeAppointmentArrival**](docs/OfficeAppointmentsApi.md#confirmofficeappointmentarrival) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/arrival |
*OfficeAppointmentsApi* | [**confirmOfficeAppointmentBooking**](docs/OfficeAppointmentsApi.md#confirmofficeappointmentbooking) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/confirmation |
*OfficeAppointmentsApi* | [**createOfficeAppointment**](docs/OfficeAppointmentsApi.md#createofficeappointment) | **POST** /clinics/{clinicId}/office-appointments |
*OfficeAppointmentsApi* | [**getOfficeAppointment**](docs/OfficeAppointmentsApi.md#getofficeappointment) | **GET** /clinics/{clinicId}/office-appointments/{appointmentId} |
*OfficeAppointmentsApi* | [**listOfficeAppointments**](docs/OfficeAppointmentsApi.md#listofficeappointments) | **GET** /clinics/{clinicId}/office-appointments |
*OfficeAppointmentsApi* | [**rejectOfficeAppointmentBooking**](docs/OfficeAppointmentsApi.md#rejectofficeappointmentbooking) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/rejection |
*OfficeAppointmentsApi* | [**startOfficeConsultation**](docs/OfficeAppointmentsApi.md#startofficeconsultation) | **POST** /clinics/{clinicId}/office-appointments/{appointmentId}/consultation/start |
*PlatformApi* | [**getPlatformAccess**](docs/PlatformApi.md#getplatformaccess) | **GET** /platform/access |
*PlatformApi* | [**getPlatformAudit**](docs/PlatformApi.md#getplatformaudit) | **GET** /platform/audit |
*PlatformApi* | [**getPlatformClinics**](docs/PlatformApi.md#getplatformclinics) | **GET** /platform/clinics |
*PlatformApi* | [**getPlatformOverview**](docs/PlatformApi.md#getplatformoverview) | **GET** /platform/overview |
*PlatformApi* | [**updatePlatformClinicModeration**](docs/PlatformApi.md#updateplatformclinicmoderation) | **PATCH** /platform/clinics/{clinicId}/moderation |
*PushApi* | [**disableMyPushInstallation**](docs/PushApi.md#disablemypushinstallation) | **DELETE** /me/push/installations/{installationId} |
*PushApi* | [**getMyPushInstallation**](docs/PushApi.md#getmypushinstallation) | **GET** /me/push/installations/{installationId} |
*PushApi* | [**getPushConfiguration**](docs/PushApi.md#getpushconfiguration) | **GET** /me/push/configuration |
*PushApi* | [**registerAndroidPush**](docs/PushApi.md#registerandroidpush) | **POST** /me/push/android |
*PushApi* | [**registerWebPush**](docs/PushApi.md#registerwebpush) | **POST** /me/push/web |
*PushApi* | [**testMyPushInstallation**](docs/PushApi.md#testmypushinstallation) | **POST** /me/push/installations/{installationId}/test |
*QueueApi* | [**getMyAppointmentQueue**](docs/QueueApi.md#getmyappointmentqueue) | **GET** /me/appointments/{appointmentId}/queue |
*QueueApi* | [**getPublicClinicQueue**](docs/QueueApi.md#getpublicclinicqueue) | **GET** /directory/{slug}/queue |
*QueueApi* | [**getStaffClinicQueue**](docs/QueueApi.md#getstaffclinicqueue) | **GET** /clinics/{clinicId}/queue |
*ReceptionApi* | [**confirmAppointmentCheckIn**](docs/ReceptionApi.md#confirmappointmentcheckin) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/check-in |
*ReceptionApi* | [**confirmClinicAppointmentBooking**](docs/ReceptionApi.md#confirmclinicappointmentbooking) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/confirmation |
*ReceptionApi* | [**getClinicAppointment**](docs/ReceptionApi.md#getclinicappointment) | **GET** /clinics/{clinicId}/appointments/{appointmentId} |
*ReceptionApi* | [**getClinicAppointments**](docs/ReceptionApi.md#getclinicappointments) | **GET** /clinics/{clinicId}/appointments |
*ReceptionApi* | [**getClinicQueueSettings**](docs/ReceptionApi.md#getclinicqueuesettings) | **GET** /clinics/{clinicId}/queue/settings |
*ReceptionApi* | [**lookupClinicBookingsByPhone**](docs/ReceptionApi.md#lookupclinicbookingsbyphone) | **POST** /clinics/{clinicId}/appointments/lookup |
*ReceptionApi* | [**moveClinicQueueNext**](docs/ReceptionApi.md#moveclinicqueuenext) | **POST** /clinics/{clinicId}/queue/next |
*ReceptionApi* | [**rejectClinicAppointmentBooking**](docs/ReceptionApi.md#rejectclinicappointmentbooking) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/rejection |
*ReceptionApi* | [**updateClinicQueueSettings**](docs/ReceptionApi.md#updateclinicqueuesettings) | **PATCH** /clinics/{clinicId}/queue/settings |
*StaffApi* | [**acceptInvitation**](docs/StaffApi.md#acceptinvitation) | **POST** /invitations/accept |
*StaffApi* | [**createInvitation**](docs/StaffApi.md#createinvitation) | **POST** /clinics/{clinicId}/invitations |
*StaffApi* | [**getInvitations**](docs/StaffApi.md#getinvitations) | **GET** /clinics/{clinicId}/invitations |
*StaffApi* | [**getStaff**](docs/StaffApi.md#getstaff) | **GET** /clinics/{clinicId}/staff |
*StaffApi* | [**previewInvitation**](docs/StaffApi.md#previewinvitation) | **POST** /invitations/preview |
*StaffApi* | [**removeStaff**](docs/StaffApi.md#removestaff) | **DELETE** /clinics/{clinicId}/staff/{accountId} |
*StaffApi* | [**revokeInvitation**](docs/StaffApi.md#revokeinvitation) | **DELETE** /clinics/{clinicId}/invitations/{invitationId} |
*SystemApi* | [**getHealth**](docs/SystemApi.md#gethealth) | **GET** /health |
*VideoApi* | [**admitVideoConsultation**](docs/VideoApi.md#admitvideoconsultation) | **POST** /clinics/{clinicId}/appointments/{appointmentId}/video/admit |
*VideoApi* | [**endVideoConsultation**](docs/VideoApi.md#endvideoconsultation) | **POST** /video/{sessionId}/end |
*VideoApi* | [**getClinicVideoConsultation**](docs/VideoApi.md#getclinicvideoconsultation) | **GET** /clinics/{clinicId}/appointments/{appointmentId}/video |
*VideoApi* | [**getMyVideoConsultation**](docs/VideoApi.md#getmyvideoconsultation) | **GET** /me/appointments/{appointmentId}/video |
*VideoApi* | [**getVideoSession**](docs/VideoApi.md#getvideosession) | **GET** /video/{sessionId} |
*VideoApi* | [**getVideoSignals**](docs/VideoApi.md#getvideosignals) | **GET** /video/{sessionId}/signals |
*VideoApi* | [**requestVideoConsultation**](docs/VideoApi.md#requestvideoconsultation) | **POST** /me/appointments/{appointmentId}/video |
*VideoApi* | [**sendVideoSignal**](docs/VideoApi.md#sendvideosignal) | **POST** /video/{sessionId}/signals |


### Models

- [Account](docs/Account.md)
- [ActionResult](docs/ActionResult.md)
- [AiAnswerProductArguments](docs/AiAnswerProductArguments.md)
- [AiBridgeRequest](docs/AiBridgeRequest.md)
- [AiBridgeRequestChoicesInner](docs/AiBridgeRequestChoicesInner.md)
- [AiClarifyArguments](docs/AiClarifyArguments.md)
- [AiFindSlotsArguments](docs/AiFindSlotsArguments.md)
- [AiPlan](docs/AiPlan.md)
- [AiPrepareBookingArguments](docs/AiPrepareBookingArguments.md)
- [AiProviderDisclosure](docs/AiProviderDisclosure.md)
- [AiReadScheduleArguments](docs/AiReadScheduleArguments.md)
- [AiToolArguments](docs/AiToolArguments.md)
- [AndroidPushRegistration](docs/AndroidPushRegistration.md)
- [ApiError](docs/ApiError.md)
- [AppointmentClinic](docs/AppointmentClinic.md)
- [AppointmentCreate](docs/AppointmentCreate.md)
- [AppointmentPatientContact](docs/AppointmentPatientContact.md)
- [AppointmentPractitioner](docs/AppointmentPractitioner.md)
- [ArrivalRequest](docs/ArrivalRequest.md)
- [BookingConfirmation](docs/BookingConfirmation.md)
- [BookingPhoneLookup](docs/BookingPhoneLookup.md)
- [CalendlyAuthorization](docs/CalendlyAuthorization.md)
- [CalendlyConnectComplete](docs/CalendlyConnectComplete.md)
- [CalendlyConnectStart](docs/CalendlyConnectStart.md)
- [CalendlyConnection](docs/CalendlyConnection.md)
- [CalendlyDisconnect](docs/CalendlyDisconnect.md)
- [CheckInConfirmation](docs/CheckInConfirmation.md)
- [ClinicBookingLookup](docs/ClinicBookingLookup.md)
- [ClinicBookingRejection](docs/ClinicBookingRejection.md)
- [ClinicCancellation](docs/ClinicCancellation.md)
- [ClinicCreate](docs/ClinicCreate.md)
- [ClinicMembership](docs/ClinicMembership.md)
- [ClinicPatientContact](docs/ClinicPatientContact.md)
- [ClinicQueue](docs/ClinicQueue.md)
- [ClinicQueueMoveNext](docs/ClinicQueueMoveNext.md)
- [ClinicQueueSettings](docs/ClinicQueueSettings.md)
- [ClinicQueueUpdate](docs/ClinicQueueUpdate.md)
- [ClinicSlotReplacement](docs/ClinicSlotReplacement.md)
- [ConsultationComplete](docs/ConsultationComplete.md)
- [ConsultationStart](docs/ConsultationStart.md)
- [DirectoryPage](docs/DirectoryPage.md)
- [DirectoryProfile](docs/DirectoryProfile.md)
- [DirectorySettings](docs/DirectorySettings.md)
- [DirectoryUpdate](docs/DirectoryUpdate.md)
- [EventsAccepted](docs/EventsAccepted.md)
- [Health](docs/Health.md)
- [InboxNotification](docs/InboxNotification.md)
- [InvitationAccept](docs/InvitationAccept.md)
- [InvitationCreate](docs/InvitationCreate.md)
- [InvitationCreated](docs/InvitationCreated.md)
- [InvitationPreview](docs/InvitationPreview.md)
- [InvitationsPage](docs/InvitationsPage.md)
- [ManagedSlot](docs/ManagedSlot.md)
- [ManagedSlotPage](docs/ManagedSlotPage.md)
- [MyAppointmentQueue](docs/MyAppointmentQueue.md)
- [NotificationClinic](docs/NotificationClinic.md)
- [NotificationPage](docs/NotificationPage.md)
- [NotificationRead](docs/NotificationRead.md)
- [OfficeAppointment](docs/OfficeAppointment.md)
- [OfficeAppointmentCreate](docs/OfficeAppointmentCreate.md)
- [OfficeAppointmentPage](docs/OfficeAppointmentPage.md)
- [PatientAppointment](docs/PatientAppointment.md)
- [PatientAppointmentPage](docs/PatientAppointmentPage.md)
- [PlatformAccess](docs/PlatformAccess.md)
- [PlatformAuditEntry](docs/PlatformAuditEntry.md)
- [PlatformAuditPage](docs/PlatformAuditPage.md)
- [PlatformClinic](docs/PlatformClinic.md)
- [PlatformClinicPage](docs/PlatformClinicPage.md)
- [PlatformModerationUpdate](docs/PlatformModerationUpdate.md)
- [PlatformOverview](docs/PlatformOverview.md)
- [ProfileUpdate](docs/ProfileUpdate.md)
- [PublicClinic](docs/PublicClinic.md)
- [PublicClinicSummary](docs/PublicClinicSummary.md)
- [PublicSlot](docs/PublicSlot.md)
- [PublicSlotPage](docs/PublicSlotPage.md)
- [PushConfiguration](docs/PushConfiguration.md)
- [PushDisable](docs/PushDisable.md)
- [PushInstallation](docs/PushInstallation.md)
- [PushTest](docs/PushTest.md)
- [PushTestReceipt](docs/PushTestReceipt.md)
- [SlotCreate](docs/SlotCreate.md)
- [StaffAppointment](docs/StaffAppointment.md)
- [StaffAppointmentPage](docs/StaffAppointmentPage.md)
- [StaffClinicQueue](docs/StaffClinicQueue.md)
- [StaffInvitation](docs/StaffInvitation.md)
- [StaffMember](docs/StaffMember.md)
- [StaffPage](docs/StaffPage.md)
- [UsageBatch](docs/UsageBatch.md)
- [UsageEvent](docs/UsageEvent.md)
- [User](docs/User.md)
- [VideoAdmission](docs/VideoAdmission.md)
- [VideoEnd](docs/VideoEnd.md)
- [VideoIceServer](docs/VideoIceServer.md)
- [VideoRequest](docs/VideoRequest.md)
- [VideoSession](docs/VideoSession.md)
- [VideoSignal](docs/VideoSignal.md)
- [VideoSignalCreate](docs/VideoSignalCreate.md)
- [VideoSignalPage](docs/VideoSignalPage.md)
- [VideoSignalReceipt](docs/VideoSignalReceipt.md)
- [WebPushRegistration](docs/WebPushRegistration.md)

### Authorization


Authentication schemes defined for the API:
<a id="CalendlyBrowserBinding"></a>
#### CalendlyBrowserBinding


- **Type**: API key
- **API key parameter name**: `__Host-bookwell_calendly`
- **Location**:
<a id="FirebaseBearer"></a>
#### FirebaseBearer


- **Type**: HTTP Bearer Token authentication (Firebase ID token)

## About

This TypeScript SDK client supports the [Fetch API](https://fetch.spec.whatwg.org/)
and is automatically generated by the
[OpenAPI Generator](https://openapi-generator.tech) project:

- API version: `0.19.1`
- Package version: `0.19.1`
- Generator version: `7.28.0`
- Build package: `org.openapitools.codegen.languages.TypeScriptFetchClientCodegen`

The generated npm module supports the following:

- Environments
  * Node.js
  * Webpack
  * Browserify
- Language levels
  * ES5 - you must have a Promises/A+ library installed
  * ES6
- Module systems
  * CommonJS
  * ES6 module system


## Development

### Building

To build the TypeScript source code, you need to have Node.js and npm installed.
After cloning the repository, navigate to the project directory and run:

```bash
npm install
npm run build
```

### Publishing

Once you've built the package, you can publish it to npm:

```bash
npm publish
```

## License

[]()
