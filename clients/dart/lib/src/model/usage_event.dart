//
// AUTO-GENERATED FILE, DO NOT MODIFY!
//

// ignore_for_file: unused_element
import 'package:copy_with_extension/copy_with_extension.dart';
import 'package:json_annotation/json_annotation.dart';

part 'usage_event.g.dart';


@CopyWith()
@JsonSerializable(
  checked: true,
  createToJson: true,
  disallowUnrecognizedKeys: false,
  explicitToJson: true,
)
class UsageEvent {
  /// Returns a new [UsageEvent] instance.
  UsageEvent({

    required  this.id,

    required  this.session,

    required  this.event,

    required  this.screen,

    required  this.outcome,

    required  this.duration,

    required  this.platform,

    required  this.device,

    required  this.language,

    required  this.mode,

     this.action,

     this.step,

     this.campaign,
  });

  @JsonKey(

    name: r'id',
    required: true,
    includeIfNull: false,
  )


  final String id;



      /// Random session identifier; hashed by the collector, never an account identifier.
  @JsonKey(

    name: r'session',
    required: true,
    includeIfNull: false,
  )


  final String session;



  @JsonKey(

    name: r'event',
    required: true,
    includeIfNull: false,
  )


  final UsageEventEventEnum event;



  @JsonKey(

    name: r'screen',
    required: true,
    includeIfNull: false,
  )


  final UsageEventScreenEnum screen;



  @JsonKey(

    name: r'outcome',
    required: true,
    includeIfNull: false,
  )


  final UsageEventOutcomeEnum outcome;



          // minimum: 0
          // maximum: 300000
  @JsonKey(

    name: r'duration',
    required: true,
    includeIfNull: false,
  )


  final int duration;



  @JsonKey(

    name: r'platform',
    required: true,
    includeIfNull: false,
  )


  final UsageEventPlatformEnum platform;



  @JsonKey(

    name: r'device',
    required: true,
    includeIfNull: false,
  )


  final UsageEventDeviceEnum device;



  @JsonKey(

    name: r'language',
    required: true,
    includeIfNull: false,
  )


  final UsageEventLanguageEnum language;



  @JsonKey(

    name: r'mode',
    required: true,
    includeIfNull: false,
  )


  final UsageEventModeEnum mode;



  @JsonKey(

    name: r'action',
    required: false,
    includeIfNull: false,
  )


  final UsageEventActionEnum? action;



          // minimum: 1
          // maximum: 12
  @JsonKey(

    name: r'step',
    required: false,
    includeIfNull: false,
  )


  final int? step;



      /// Optional reviewed campaign category, captured only when analytics is permitted. Never accept arbitrary UTM strings, URLs, referrers, click IDs or identity values. Absence means unattributed, not a guessed direct visit.
  @JsonKey(

    name: r'campaign',
    required: false,
    includeIfNull: false,
  )


  final UsageEventCampaignEnum? campaign;





    @override
    bool operator ==(Object other) => identical(this, other) || other is UsageEvent &&
      other.id == id &&
      other.session == session &&
      other.event == event &&
      other.screen == screen &&
      other.outcome == outcome &&
      other.duration == duration &&
      other.platform == platform &&
      other.device == device &&
      other.language == language &&
      other.mode == mode &&
      other.action == action &&
      other.step == step &&
      other.campaign == campaign;

    @override
    int get hashCode =>
        id.hashCode +
        session.hashCode +
        event.hashCode +
        screen.hashCode +
        outcome.hashCode +
        duration.hashCode +
        platform.hashCode +
        device.hashCode +
        language.hashCode +
        mode.hashCode +
        action.hashCode +
        step.hashCode +
        campaign.hashCode;

  factory UsageEvent.fromJson(Map<String, dynamic> json) => _$UsageEventFromJson(json);

  Map<String, dynamic> toJson() => _$UsageEventToJson(this);

  @override
  String toString() {
    return toJson().toString();
  }

}

enum UsageEventEventEnum {
@JsonValue(r'screen_view')
screenView(r'screen_view'),
@JsonValue(r'action_attempt')
actionAttempt(r'action_attempt'),
@JsonValue(r'action_success')
actionSuccess(r'action_success'),
@JsonValue(r'action_failure')
actionFailure(r'action_failure'),
@JsonValue(r'flow_abandon')
flowAbandon(r'flow_abandon'),
@JsonValue(r'load_complete')
loadComplete(r'load_complete'),
@JsonValue(r'app_error')
appError(r'app_error'),
@JsonValue(r'download')
download(r'download'),
@JsonValue(r'install')
install(r'install'),
@JsonValue(r'video_connection')
videoConnection(r'video_connection'),
@JsonValue(r'tutorial_start')
tutorialStart(r'tutorial_start'),
@JsonValue(r'tutorial_step')
tutorialStep(r'tutorial_step'),
@JsonValue(r'tutorial_skip')
tutorialSkip(r'tutorial_skip'),
@JsonValue(r'tutorial_complete')
tutorialComplete(r'tutorial_complete');

const UsageEventEventEnum(this.value);

final String value;

@override
String toString() => value;
}


enum UsageEventScreenEnum {
@JsonValue(r'marketing')
marketing(r'marketing'),
@JsonValue(r'signin')
signin(r'signin'),
@JsonValue(r'signup')
signup(r'signup'),
@JsonValue(r'verification')
verification(r'verification'),
@JsonValue(r'recovery')
recovery(r'recovery'),
@JsonValue(r'profile')
profile(r'profile'),
@JsonValue(r'clinic_setup')
clinicSetup(r'clinic_setup'),
@JsonValue(r'staff_invite')
staffInvite(r'staff_invite'),
@JsonValue(r'clinic')
clinic(r'clinic'),
@JsonValue(r'booking')
booking(r'booking'),
@JsonValue(r'queue')
queue(r'queue'),
@JsonValue(r'appointment')
appointment(r'appointment'),
@JsonValue(r'video')
video(r'video'),
@JsonValue(r'downloads')
downloads(r'downloads'),
@JsonValue(r'clinic_directory')
clinicDirectory(r'clinic_directory'),
@JsonValue(r'clinic_publication')
clinicPublication(r'clinic_publication'),
@JsonValue(r'staff_team')
staffTeam(r'staff_team'),
@JsonValue(r'staff_join')
staffJoin(r'staff_join'),
@JsonValue(r'app')
app(r'app'),
@JsonValue(r'clinic_availability')
clinicAvailability(r'clinic_availability'),
@JsonValue(r'platform_admin')
platformAdmin(r'platform_admin'),
@JsonValue(r'notifications')
notifications(r'notifications'),
@JsonValue(r'clinician_integrations')
clinicianIntegrations(r'clinician_integrations'),
@JsonValue(r'push_settings')
pushSettings(r'push_settings');

const UsageEventScreenEnum(this.value);

final String value;

@override
String toString() => value;
}


enum UsageEventOutcomeEnum {
@JsonValue(r'none')
none(r'none'),
@JsonValue(r'success')
success(r'success'),
@JsonValue(r'cancelled')
cancelled(r'cancelled'),
@JsonValue(r'network')
network(r'network'),
@JsonValue(r'timeout')
timeout(r'timeout'),
@JsonValue(r'validation')
validation(r'validation'),
@JsonValue(r'permission')
permission(r'permission'),
@JsonValue(r'unavailable')
unavailable(r'unavailable'),
@JsonValue(r'conflict')
conflict(r'conflict'),
@JsonValue(r'verification_required')
verificationRequired(r'verification_required'),
@JsonValue(r'unknown')
unknown(r'unknown');

const UsageEventOutcomeEnum(this.value);

final String value;

@override
String toString() => value;
}


enum UsageEventPlatformEnum {
@JsonValue(r'web')
web(r'web'),
@JsonValue(r'android')
android(r'android'),
@JsonValue(r'ios')
ios(r'ios');

const UsageEventPlatformEnum(this.value);

final String value;

@override
String toString() => value;
}


enum UsageEventDeviceEnum {
@JsonValue(r'mobile')
mobile(r'mobile'),
@JsonValue(r'tablet')
tablet(r'tablet'),
@JsonValue(r'desktop')
desktop(r'desktop');

const UsageEventDeviceEnum(this.value);

final String value;

@override
String toString() => value;
}


enum UsageEventLanguageEnum {
@JsonValue(r'en')
en(r'en'),
@JsonValue(r'ar')
ar(r'ar');

const UsageEventLanguageEnum(this.value);

final String value;

@override
String toString() => value;
}


enum UsageEventModeEnum {
@JsonValue(r'browser')
browser(r'browser'),
@JsonValue(r'pwa')
pwa(r'pwa'),
@JsonValue(r'native')
native_(r'native');

const UsageEventModeEnum(this.value);

final String value;

@override
String toString() => value;
}


enum UsageEventActionEnum {
@JsonValue(r'sign_in_google')
signInGoogle(r'sign_in_google'),
@JsonValue(r'sign_in_email')
signInEmail(r'sign_in_email'),
@JsonValue(r'signup')
signup(r'signup'),
@JsonValue(r'reset_password')
resetPassword(r'reset_password'),
@JsonValue(r'verify_email')
verifyEmail(r'verify_email'),
@JsonValue(r'save_profile')
saveProfile(r'save_profile'),
@JsonValue(r'change_email')
changeEmail(r'change_email'),
@JsonValue(r'delete_account')
deleteAccount(r'delete_account'),
@JsonValue(r'create_clinic')
createClinic(r'create_clinic'),
@JsonValue(r'edit_clinic')
editClinic(r'edit_clinic'),
@JsonValue(r'delete_clinic')
deleteClinic(r'delete_clinic'),
@JsonValue(r'invite_staff')
inviteStaff(r'invite_staff'),
@JsonValue(r'accept_invite')
acceptInvite(r'accept_invite'),
@JsonValue(r'join_clinic')
joinClinic(r'join_clinic'),
@JsonValue(r'select_clinic')
selectClinic(r'select_clinic'),
@JsonValue(r'book_appointment')
bookAppointment(r'book_appointment'),
@JsonValue(r'request_arrival')
requestArrival(r'request_arrival'),
@JsonValue(r'confirm_arrival')
confirmArrival(r'confirm_arrival'),
@JsonValue(r'start_consultation')
startConsultation(r'start_consultation'),
@JsonValue(r'complete_consultation')
completeConsultation(r'complete_consultation'),
@JsonValue(r'cancel_appointment')
cancelAppointment(r'cancel_appointment'),
@JsonValue(r'request_video')
requestVideo(r'request_video'),
@JsonValue(r'admit_video')
admitVideo(r'admit_video'),
@JsonValue(r'join_video')
joinVideo(r'join_video'),
@JsonValue(r'leave_video')
leaveVideo(r'leave_video'),
@JsonValue(r'mute_microphone')
muteMicrophone(r'mute_microphone'),
@JsonValue(r'unmute_microphone')
unmuteMicrophone(r'unmute_microphone'),
@JsonValue(r'pause_camera')
pauseCamera(r'pause_camera'),
@JsonValue(r'resume_camera')
resumeCamera(r'resume_camera'),
@JsonValue(r'switch_language')
switchLanguage(r'switch_language'),
@JsonValue(r'download_android')
downloadAndroid(r'download_android'),
@JsonValue(r'install_pwa')
installPwa(r'install_pwa'),
@JsonValue(r'tutorial')
tutorial(r'tutorial'),
@JsonValue(r'browse_clinics')
browseClinics(r'browse_clinics'),
@JsonValue(r'filter_clinics')
filterClinics(r'filter_clinics'),
@JsonValue(r'view_clinic')
viewClinic(r'view_clinic'),
@JsonValue(r'load_more_clinics')
loadMoreClinics(r'load_more_clinics'),
@JsonValue(r'publish_clinic')
publishClinic(r'publish_clinic'),
@JsonValue(r'withdraw_clinic')
withdrawClinic(r'withdraw_clinic'),
@JsonValue(r'save_private_profile')
savePrivateProfile(r'save_private_profile'),
@JsonValue(r'revoke_invite')
revokeInvite(r'revoke_invite'),
@JsonValue(r'remove_staff')
removeStaff(r'remove_staff'),
@JsonValue(r'review_invite')
reviewInvite(r'review_invite'),
@JsonValue(r'sign_out')
signOut(r'sign_out'),
@JsonValue(r'check_verification')
checkVerification(r'check_verification'),
@JsonValue(r'browse_slots')
browseSlots(r'browse_slots'),
@JsonValue(r'create_slot')
createSlot(r'create_slot'),
@JsonValue(r'cancel_slot')
cancelSlot(r'cancel_slot'),
@JsonValue(r'view_platform')
viewPlatform(r'view_platform'),
@JsonValue(r'browse_platform_clinics')
browsePlatformClinics(r'browse_platform_clinics'),
@JsonValue(r'moderate_clinic')
moderateClinic(r'moderate_clinic'),
@JsonValue(r'view_platform_audit')
viewPlatformAudit(r'view_platform_audit'),
@JsonValue(r'view_queue')
viewQueue(r'view_queue'),
@JsonValue(r'refresh_queue')
refreshQueue(r'refresh_queue'),
@JsonValue(r'view_notifications')
viewNotifications(r'view_notifications'),
@JsonValue(r'refresh_notifications')
refreshNotifications(r'refresh_notifications'),
@JsonValue(r'read_notification')
readNotification(r'read_notification'),
@JsonValue(r'open_notification')
openNotification(r'open_notification'),
@JsonValue(r'view_calendly')
viewCalendly(r'view_calendly'),
@JsonValue(r'connect_calendly')
connectCalendly(r'connect_calendly'),
@JsonValue(r'complete_calendly')
completeCalendly(r'complete_calendly'),
@JsonValue(r'disconnect_calendly')
disconnectCalendly(r'disconnect_calendly'),
@JsonValue(r'view_push_settings')
viewPushSettings(r'view_push_settings'),
@JsonValue(r'enable_push')
enablePush(r'enable_push'),
@JsonValue(r'disable_push')
disablePush(r'disable_push'),
@JsonValue(r'test_push')
testPush(r'test_push');

const UsageEventActionEnum(this.value);

final String value;

@override
String toString() => value;
}


/// Optional reviewed campaign category, captured only when analytics is permitted. Never accept arbitrary UTM strings, URLs, referrers, click IDs or identity values. Absence means unattributed, not a guessed direct visit.
enum UsageEventCampaignEnum {
@JsonValue(r'mvp_launch')
mvpLaunch(r'mvp_launch'),
@JsonValue(r'scheduled_video')
scheduledVideo(r'scheduled_video'),
@JsonValue(r'notifications')
notifications(r'notifications'),
@JsonValue(r'calendly')
calendly(r'calendly'),
@JsonValue(r'on_demand')
onDemand(r'on_demand');

const UsageEventCampaignEnum(this.value);

final String value;

@override
String toString() => value;
}
