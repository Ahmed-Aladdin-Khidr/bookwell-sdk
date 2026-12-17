import 'package:bookwell_sdk/src/model/account.dart';
import 'package:bookwell_sdk/src/model/action_result.dart';
import 'package:bookwell_sdk/src/model/ai_answer_product_arguments.dart';
import 'package:bookwell_sdk/src/model/ai_bridge_request.dart';
import 'package:bookwell_sdk/src/model/ai_bridge_request_choices_inner.dart';
import 'package:bookwell_sdk/src/model/ai_clarify_arguments.dart';
import 'package:bookwell_sdk/src/model/ai_find_slots_arguments.dart';
import 'package:bookwell_sdk/src/model/ai_plan.dart';
import 'package:bookwell_sdk/src/model/ai_prepare_booking_arguments.dart';
import 'package:bookwell_sdk/src/model/ai_provider_disclosure.dart';
import 'package:bookwell_sdk/src/model/ai_read_schedule_arguments.dart';
import 'package:bookwell_sdk/src/model/ai_tool_arguments.dart';
import 'package:bookwell_sdk/src/model/android_push_registration.dart';
import 'package:bookwell_sdk/src/model/api_error.dart';
import 'package:bookwell_sdk/src/model/appointment_clinic.dart';
import 'package:bookwell_sdk/src/model/appointment_create.dart';
import 'package:bookwell_sdk/src/model/appointment_patient_contact.dart';
import 'package:bookwell_sdk/src/model/appointment_practitioner.dart';
import 'package:bookwell_sdk/src/model/arrival_request.dart';
import 'package:bookwell_sdk/src/model/booking_confirmation.dart';
import 'package:bookwell_sdk/src/model/booking_phone_lookup.dart';
import 'package:bookwell_sdk/src/model/calendly_authorization.dart';
import 'package:bookwell_sdk/src/model/calendly_connect_complete.dart';
import 'package:bookwell_sdk/src/model/calendly_connect_start.dart';
import 'package:bookwell_sdk/src/model/calendly_connection.dart';
import 'package:bookwell_sdk/src/model/calendly_disconnect.dart';
import 'package:bookwell_sdk/src/model/check_in_confirmation.dart';
import 'package:bookwell_sdk/src/model/clinic_booking_lookup.dart';
import 'package:bookwell_sdk/src/model/clinic_booking_rejection.dart';
import 'package:bookwell_sdk/src/model/clinic_cancellation.dart';
import 'package:bookwell_sdk/src/model/clinic_create.dart';
import 'package:bookwell_sdk/src/model/clinic_membership.dart';
import 'package:bookwell_sdk/src/model/clinic_patient_contact.dart';
import 'package:bookwell_sdk/src/model/clinic_queue.dart';
import 'package:bookwell_sdk/src/model/clinic_queue_move_next.dart';
import 'package:bookwell_sdk/src/model/clinic_queue_settings.dart';
import 'package:bookwell_sdk/src/model/clinic_queue_update.dart';
import 'package:bookwell_sdk/src/model/clinic_slot_replacement.dart';
import 'package:bookwell_sdk/src/model/consultation_complete.dart';
import 'package:bookwell_sdk/src/model/consultation_start.dart';
import 'package:bookwell_sdk/src/model/directory_page.dart';
import 'package:bookwell_sdk/src/model/directory_profile.dart';
import 'package:bookwell_sdk/src/model/directory_settings.dart';
import 'package:bookwell_sdk/src/model/directory_update.dart';
import 'package:bookwell_sdk/src/model/events_accepted.dart';
import 'package:bookwell_sdk/src/model/health.dart';
import 'package:bookwell_sdk/src/model/inbox_notification.dart';
import 'package:bookwell_sdk/src/model/invitation_accept.dart';
import 'package:bookwell_sdk/src/model/invitation_create.dart';
import 'package:bookwell_sdk/src/model/invitation_created.dart';
import 'package:bookwell_sdk/src/model/invitation_preview.dart';
import 'package:bookwell_sdk/src/model/invitations_page.dart';
import 'package:bookwell_sdk/src/model/managed_slot.dart';
import 'package:bookwell_sdk/src/model/managed_slot_page.dart';
import 'package:bookwell_sdk/src/model/my_appointment_queue.dart';
import 'package:bookwell_sdk/src/model/notification_clinic.dart';
import 'package:bookwell_sdk/src/model/notification_page.dart';
import 'package:bookwell_sdk/src/model/notification_read.dart';
import 'package:bookwell_sdk/src/model/office_appointment.dart';
import 'package:bookwell_sdk/src/model/office_appointment_create.dart';
import 'package:bookwell_sdk/src/model/office_appointment_page.dart';
import 'package:bookwell_sdk/src/model/patient_appointment.dart';
import 'package:bookwell_sdk/src/model/patient_appointment_page.dart';
import 'package:bookwell_sdk/src/model/platform_access.dart';
import 'package:bookwell_sdk/src/model/platform_audit_entry.dart';
import 'package:bookwell_sdk/src/model/platform_audit_page.dart';
import 'package:bookwell_sdk/src/model/platform_clinic.dart';
import 'package:bookwell_sdk/src/model/platform_clinic_page.dart';
import 'package:bookwell_sdk/src/model/platform_moderation_update.dart';
import 'package:bookwell_sdk/src/model/platform_overview.dart';
import 'package:bookwell_sdk/src/model/profile_update.dart';
import 'package:bookwell_sdk/src/model/public_clinic.dart';
import 'package:bookwell_sdk/src/model/public_clinic_summary.dart';
import 'package:bookwell_sdk/src/model/public_slot.dart';
import 'package:bookwell_sdk/src/model/public_slot_page.dart';
import 'package:bookwell_sdk/src/model/push_configuration.dart';
import 'package:bookwell_sdk/src/model/push_disable.dart';
import 'package:bookwell_sdk/src/model/push_installation.dart';
import 'package:bookwell_sdk/src/model/push_test.dart';
import 'package:bookwell_sdk/src/model/push_test_receipt.dart';
import 'package:bookwell_sdk/src/model/slot_create.dart';
import 'package:bookwell_sdk/src/model/staff_appointment.dart';
import 'package:bookwell_sdk/src/model/staff_appointment_page.dart';
import 'package:bookwell_sdk/src/model/staff_clinic_queue.dart';
import 'package:bookwell_sdk/src/model/staff_invitation.dart';
import 'package:bookwell_sdk/src/model/staff_member.dart';
import 'package:bookwell_sdk/src/model/staff_page.dart';
import 'package:bookwell_sdk/src/model/usage_batch.dart';
import 'package:bookwell_sdk/src/model/usage_event.dart';
import 'package:bookwell_sdk/src/model/user.dart';
import 'package:bookwell_sdk/src/model/video_admission.dart';
import 'package:bookwell_sdk/src/model/video_end.dart';
import 'package:bookwell_sdk/src/model/video_ice_server.dart';
import 'package:bookwell_sdk/src/model/video_request.dart';
import 'package:bookwell_sdk/src/model/video_session.dart';
import 'package:bookwell_sdk/src/model/video_signal.dart';
import 'package:bookwell_sdk/src/model/video_signal_create.dart';
import 'package:bookwell_sdk/src/model/video_signal_page.dart';
import 'package:bookwell_sdk/src/model/video_signal_receipt.dart';
import 'package:bookwell_sdk/src/model/web_push_registration.dart';

final _regList = RegExp(r'^List<(.*)>$');
final _regSet = RegExp(r'^Set<(.*)>$');
final _regMap = RegExp(r'^Map<String,(.*)>$');

  ReturnType deserialize<ReturnType, BaseType>(dynamic value, String targetType, {bool growable= true}) {
      switch (targetType) {
        case 'String':
          return '$value' as ReturnType;
        case 'int':
          return (value is int ? value : int.parse('$value')) as ReturnType;
        case 'bool':
          if (value is bool) {
            return value as ReturnType;
          }
          final valueString = '$value'.toLowerCase();
          return (valueString == 'true' || valueString == '1') as ReturnType;
        case 'double':
          return (value is double ? value : double.parse('$value')) as ReturnType;
        case 'Account':
          return Account.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ActionResult':
          return ActionResult.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AiAnswerProductArguments':
          return AiAnswerProductArguments.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AiBridgeRequest':
          return AiBridgeRequest.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AiBridgeRequestChoicesInner':
          return AiBridgeRequestChoicesInner.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AiClarifyArguments':
          return AiClarifyArguments.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AiFindSlotsArguments':
          return AiFindSlotsArguments.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AiPlan':
          return AiPlan.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AiPrepareBookingArguments':
          return AiPrepareBookingArguments.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AiProviderDisclosure':
          return AiProviderDisclosure.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AiReadScheduleArguments':
          return AiReadScheduleArguments.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AiToolArguments':
          return AiToolArguments.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AndroidPushRegistration':
          return AndroidPushRegistration.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ApiError':
          return ApiError.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AppointmentClinic':
          return AppointmentClinic.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AppointmentCreate':
          return AppointmentCreate.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AppointmentPatientContact':
          return AppointmentPatientContact.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'AppointmentPractitioner':
          return AppointmentPractitioner.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ArrivalRequest':
          return ArrivalRequest.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'BookingConfirmation':
          return BookingConfirmation.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'BookingPhoneLookup':
          return BookingPhoneLookup.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'CalendlyAuthorization':
          return CalendlyAuthorization.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'CalendlyConnectComplete':
          return CalendlyConnectComplete.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'CalendlyConnectStart':
          return CalendlyConnectStart.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'CalendlyConnection':
          return CalendlyConnection.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'CalendlyDisconnect':
          return CalendlyDisconnect.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'CheckInConfirmation':
          return CheckInConfirmation.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ClinicBookingLookup':
          return ClinicBookingLookup.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ClinicBookingRejection':
          return ClinicBookingRejection.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ClinicCancellation':
          return ClinicCancellation.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ClinicCreate':
          return ClinicCreate.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ClinicMembership':
          return ClinicMembership.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ClinicPatientContact':
          return ClinicPatientContact.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ClinicQueue':
          return ClinicQueue.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ClinicQueueMoveNext':
          return ClinicQueueMoveNext.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ClinicQueueSettings':
          return ClinicQueueSettings.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ClinicQueueUpdate':
          return ClinicQueueUpdate.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ClinicSlotReplacement':
          return ClinicSlotReplacement.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ConsultationComplete':
          return ConsultationComplete.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ConsultationStart':
          return ConsultationStart.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'DirectoryPage':
          return DirectoryPage.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'DirectoryProfile':
          return DirectoryProfile.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'DirectorySettings':
          return DirectorySettings.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'DirectoryUpdate':
          return DirectoryUpdate.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'EventsAccepted':
          return EventsAccepted.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'Health':
          return Health.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'InboxNotification':
          return InboxNotification.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'InvitationAccept':
          return InvitationAccept.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'InvitationCreate':
          return InvitationCreate.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'InvitationCreated':
          return InvitationCreated.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'InvitationPreview':
          return InvitationPreview.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'InvitationsPage':
          return InvitationsPage.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ManagedSlot':
          return ManagedSlot.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ManagedSlotPage':
          return ManagedSlotPage.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'MyAppointmentQueue':
          return MyAppointmentQueue.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'NotificationClinic':
          return NotificationClinic.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'NotificationPage':
          return NotificationPage.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'NotificationRead':
          return NotificationRead.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'OfficeAppointment':
          return OfficeAppointment.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'OfficeAppointmentCreate':
          return OfficeAppointmentCreate.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'OfficeAppointmentPage':
          return OfficeAppointmentPage.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PatientAppointment':
          return PatientAppointment.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PatientAppointmentPage':
          return PatientAppointmentPage.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PlatformAccess':
          return PlatformAccess.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PlatformAuditEntry':
          return PlatformAuditEntry.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PlatformAuditPage':
          return PlatformAuditPage.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PlatformClinic':
          return PlatformClinic.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PlatformClinicPage':
          return PlatformClinicPage.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PlatformModerationUpdate':
          return PlatformModerationUpdate.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PlatformOverview':
          return PlatformOverview.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'ProfileUpdate':
          return ProfileUpdate.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PublicClinic':
          return PublicClinic.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PublicClinicSummary':
          return PublicClinicSummary.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PublicSlot':
          return PublicSlot.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PublicSlotPage':
          return PublicSlotPage.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PushConfiguration':
          return PushConfiguration.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PushDisable':
          return PushDisable.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PushInstallation':
          return PushInstallation.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PushTest':
          return PushTest.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'PushTestReceipt':
          return PushTestReceipt.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'SlotCreate':
          return SlotCreate.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'StaffAppointment':
          return StaffAppointment.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'StaffAppointmentPage':
          return StaffAppointmentPage.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'StaffClinicQueue':
          return StaffClinicQueue.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'StaffInvitation':
          return StaffInvitation.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'StaffMember':
          return StaffMember.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'StaffPage':
          return StaffPage.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'UsageBatch':
          return UsageBatch.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'UsageEvent':
          return UsageEvent.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'User':
          return User.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'VideoAdmission':
          return VideoAdmission.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'VideoEnd':
          return VideoEnd.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'VideoIceServer':
          return VideoIceServer.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'VideoRequest':
          return VideoRequest.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'VideoSession':
          return VideoSession.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'VideoSignal':
          return VideoSignal.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'VideoSignalCreate':
          return VideoSignalCreate.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'VideoSignalPage':
          return VideoSignalPage.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'VideoSignalReceipt':
          return VideoSignalReceipt.fromJson(value as Map<String, dynamic>) as ReturnType;
        case 'WebPushRegistration':
          return WebPushRegistration.fromJson(value as Map<String, dynamic>) as ReturnType;
        default:
          RegExpMatch? match;

          if (value is List && (match = _regList.firstMatch(targetType)) != null) {
            targetType = match![1]!; // ignore: parameter_assignments
            return value
              .map<BaseType>((dynamic v) => deserialize<BaseType, BaseType>(v, targetType, growable: growable))
              .toList(growable: growable) as ReturnType;
          }
          if (value is Set && (match = _regSet.firstMatch(targetType)) != null) {
            targetType = match![1]!; // ignore: parameter_assignments
            return value
              .map<BaseType>((dynamic v) => deserialize<BaseType, BaseType>(v, targetType, growable: growable))
              .toSet() as ReturnType;
          }
          if (value is Map && (match = _regMap.firstMatch(targetType)) != null) {
            targetType = match![1]!.trim(); // ignore: parameter_assignments
            return Map<String, BaseType>.fromIterables(
              value.keys as Iterable<String>,
              value.values.map((dynamic v) => deserialize<BaseType, BaseType>(v, targetType, growable: growable)),
            ) as ReturnType;
          }
          break;
    }
    throw Exception('Cannot deserialize');
  }
