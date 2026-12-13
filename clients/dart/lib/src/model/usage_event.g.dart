// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'usage_event.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$UsageEventCWProxy {
  UsageEvent id(String id);

  UsageEvent session(String session);

  UsageEvent event(UsageEventEventEnum event);

  UsageEvent screen(UsageEventScreenEnum screen);

  UsageEvent outcome(UsageEventOutcomeEnum outcome);

  UsageEvent duration(int duration);

  UsageEvent platform(UsageEventPlatformEnum platform);

  UsageEvent device(UsageEventDeviceEnum device);

  UsageEvent language(UsageEventLanguageEnum language);

  UsageEvent mode(UsageEventModeEnum mode);

  UsageEvent action(UsageEventActionEnum? action);

  UsageEvent step(int? step);

  UsageEvent campaign(UsageEventCampaignEnum? campaign);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `UsageEvent(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// UsageEvent(...).copyWith(id: 12, name: "My name")
  /// ```
  UsageEvent call({
    String id,
    String session,
    UsageEventEventEnum event,
    UsageEventScreenEnum screen,
    UsageEventOutcomeEnum outcome,
    int duration,
    UsageEventPlatformEnum platform,
    UsageEventDeviceEnum device,
    UsageEventLanguageEnum language,
    UsageEventModeEnum mode,
    UsageEventActionEnum? action,
    int? step,
    UsageEventCampaignEnum? campaign,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfUsageEvent.copyWith(...)` or call `instanceOfUsageEvent.copyWith.fieldName(value)` for a single field.
class _$UsageEventCWProxyImpl implements _$UsageEventCWProxy {
  const _$UsageEventCWProxyImpl(this._value);

  final UsageEvent _value;

  @override
  UsageEvent id(String id) => call(id: id);

  @override
  UsageEvent session(String session) => call(session: session);

  @override
  UsageEvent event(UsageEventEventEnum event) => call(event: event);

  @override
  UsageEvent screen(UsageEventScreenEnum screen) => call(screen: screen);

  @override
  UsageEvent outcome(UsageEventOutcomeEnum outcome) => call(outcome: outcome);

  @override
  UsageEvent duration(int duration) => call(duration: duration);

  @override
  UsageEvent platform(UsageEventPlatformEnum platform) =>
      call(platform: platform);

  @override
  UsageEvent device(UsageEventDeviceEnum device) => call(device: device);

  @override
  UsageEvent language(UsageEventLanguageEnum language) =>
      call(language: language);

  @override
  UsageEvent mode(UsageEventModeEnum mode) => call(mode: mode);

  @override
  UsageEvent action(UsageEventActionEnum? action) => call(action: action);

  @override
  UsageEvent step(int? step) => call(step: step);

  @override
  UsageEvent campaign(UsageEventCampaignEnum? campaign) =>
      call(campaign: campaign);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `UsageEvent(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// UsageEvent(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  UsageEvent call({
    Object? id = const $CopyWithPlaceholder(),
    Object? session = const $CopyWithPlaceholder(),
    Object? event = const $CopyWithPlaceholder(),
    Object? screen = const $CopyWithPlaceholder(),
    Object? outcome = const $CopyWithPlaceholder(),
    Object? duration = const $CopyWithPlaceholder(),
    Object? platform = const $CopyWithPlaceholder(),
    Object? device = const $CopyWithPlaceholder(),
    Object? language = const $CopyWithPlaceholder(),
    Object? mode = const $CopyWithPlaceholder(),
    Object? action = const $CopyWithPlaceholder(),
    Object? step = const $CopyWithPlaceholder(),
    Object? campaign = const $CopyWithPlaceholder(),
  }) {
    return UsageEvent(
      id: id == const $CopyWithPlaceholder() || id == null
          ? _value.id
          // ignore: cast_nullable_to_non_nullable
          : id as String,
      session: session == const $CopyWithPlaceholder() || session == null
          ? _value.session
          // ignore: cast_nullable_to_non_nullable
          : session as String,
      event: event == const $CopyWithPlaceholder() || event == null
          ? _value.event
          // ignore: cast_nullable_to_non_nullable
          : event as UsageEventEventEnum,
      screen: screen == const $CopyWithPlaceholder() || screen == null
          ? _value.screen
          // ignore: cast_nullable_to_non_nullable
          : screen as UsageEventScreenEnum,
      outcome: outcome == const $CopyWithPlaceholder() || outcome == null
          ? _value.outcome
          // ignore: cast_nullable_to_non_nullable
          : outcome as UsageEventOutcomeEnum,
      duration: duration == const $CopyWithPlaceholder() || duration == null
          ? _value.duration
          // ignore: cast_nullable_to_non_nullable
          : duration as int,
      platform: platform == const $CopyWithPlaceholder() || platform == null
          ? _value.platform
          // ignore: cast_nullable_to_non_nullable
          : platform as UsageEventPlatformEnum,
      device: device == const $CopyWithPlaceholder() || device == null
          ? _value.device
          // ignore: cast_nullable_to_non_nullable
          : device as UsageEventDeviceEnum,
      language: language == const $CopyWithPlaceholder() || language == null
          ? _value.language
          // ignore: cast_nullable_to_non_nullable
          : language as UsageEventLanguageEnum,
      mode: mode == const $CopyWithPlaceholder() || mode == null
          ? _value.mode
          // ignore: cast_nullable_to_non_nullable
          : mode as UsageEventModeEnum,
      action: action == const $CopyWithPlaceholder()
          ? _value.action
          // ignore: cast_nullable_to_non_nullable
          : action as UsageEventActionEnum?,
      step: step == const $CopyWithPlaceholder()
          ? _value.step
          // ignore: cast_nullable_to_non_nullable
          : step as int?,
      campaign: campaign == const $CopyWithPlaceholder()
          ? _value.campaign
          // ignore: cast_nullable_to_non_nullable
          : campaign as UsageEventCampaignEnum?,
    );
  }
}

extension $UsageEventCopyWith on UsageEvent {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfUsageEvent.copyWith(...)` or `instanceOfUsageEvent.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$UsageEventCWProxy get copyWith => _$UsageEventCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

UsageEvent _$UsageEventFromJson(Map<String, dynamic> json) =>
    $checkedCreate('UsageEvent', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'id',
          'session',
          'event',
          'screen',
          'outcome',
          'duration',
          'platform',
          'device',
          'language',
          'mode',
        ],
      );
      final val = UsageEvent(
        id: $checkedConvert('id', (v) => v as String),
        session: $checkedConvert('session', (v) => v as String),
        event: $checkedConvert(
          'event',
          (v) => $enumDecode(_$UsageEventEventEnumEnumMap, v),
        ),
        screen: $checkedConvert(
          'screen',
          (v) => $enumDecode(_$UsageEventScreenEnumEnumMap, v),
        ),
        outcome: $checkedConvert(
          'outcome',
          (v) => $enumDecode(_$UsageEventOutcomeEnumEnumMap, v),
        ),
        duration: $checkedConvert('duration', (v) => (v as num).toInt()),
        platform: $checkedConvert(
          'platform',
          (v) => $enumDecode(_$UsageEventPlatformEnumEnumMap, v),
        ),
        device: $checkedConvert(
          'device',
          (v) => $enumDecode(_$UsageEventDeviceEnumEnumMap, v),
        ),
        language: $checkedConvert(
          'language',
          (v) => $enumDecode(_$UsageEventLanguageEnumEnumMap, v),
        ),
        mode: $checkedConvert(
          'mode',
          (v) => $enumDecode(_$UsageEventModeEnumEnumMap, v),
        ),
        action: $checkedConvert(
          'action',
          (v) => $enumDecodeNullable(_$UsageEventActionEnumEnumMap, v),
        ),
        step: $checkedConvert('step', (v) => (v as num?)?.toInt()),
        campaign: $checkedConvert(
          'campaign',
          (v) => $enumDecodeNullable(_$UsageEventCampaignEnumEnumMap, v),
        ),
      );
      return val;
    });

Map<String, dynamic> _$UsageEventToJson(UsageEvent instance) =>
    <String, dynamic>{
      'id': instance.id,
      'session': instance.session,
      'event': _$UsageEventEventEnumEnumMap[instance.event]!,
      'screen': _$UsageEventScreenEnumEnumMap[instance.screen]!,
      'outcome': _$UsageEventOutcomeEnumEnumMap[instance.outcome]!,
      'duration': instance.duration,
      'platform': _$UsageEventPlatformEnumEnumMap[instance.platform]!,
      'device': _$UsageEventDeviceEnumEnumMap[instance.device]!,
      'language': _$UsageEventLanguageEnumEnumMap[instance.language]!,
      'mode': _$UsageEventModeEnumEnumMap[instance.mode]!,
      'action': ?_$UsageEventActionEnumEnumMap[instance.action],
      'step': ?instance.step,
      'campaign': ?_$UsageEventCampaignEnumEnumMap[instance.campaign],
    };

const _$UsageEventEventEnumEnumMap = {
  UsageEventEventEnum.screenView: 'screen_view',
  UsageEventEventEnum.actionAttempt: 'action_attempt',
  UsageEventEventEnum.actionSuccess: 'action_success',
  UsageEventEventEnum.actionFailure: 'action_failure',
  UsageEventEventEnum.flowAbandon: 'flow_abandon',
  UsageEventEventEnum.loadComplete: 'load_complete',
  UsageEventEventEnum.appError: 'app_error',
  UsageEventEventEnum.download: 'download',
  UsageEventEventEnum.install: 'install',
  UsageEventEventEnum.videoConnection: 'video_connection',
  UsageEventEventEnum.tutorialStart: 'tutorial_start',
  UsageEventEventEnum.tutorialStep: 'tutorial_step',
  UsageEventEventEnum.tutorialSkip: 'tutorial_skip',
  UsageEventEventEnum.tutorialComplete: 'tutorial_complete',
};

const _$UsageEventScreenEnumEnumMap = {
  UsageEventScreenEnum.marketing: 'marketing',
  UsageEventScreenEnum.signin: 'signin',
  UsageEventScreenEnum.signup: 'signup',
  UsageEventScreenEnum.verification: 'verification',
  UsageEventScreenEnum.recovery: 'recovery',
  UsageEventScreenEnum.profile: 'profile',
  UsageEventScreenEnum.clinicSetup: 'clinic_setup',
  UsageEventScreenEnum.staffInvite: 'staff_invite',
  UsageEventScreenEnum.clinic: 'clinic',
  UsageEventScreenEnum.booking: 'booking',
  UsageEventScreenEnum.queue: 'queue',
  UsageEventScreenEnum.appointment: 'appointment',
  UsageEventScreenEnum.video: 'video',
  UsageEventScreenEnum.downloads: 'downloads',
  UsageEventScreenEnum.clinicDirectory: 'clinic_directory',
  UsageEventScreenEnum.clinicPublication: 'clinic_publication',
  UsageEventScreenEnum.staffTeam: 'staff_team',
  UsageEventScreenEnum.staffJoin: 'staff_join',
  UsageEventScreenEnum.app: 'app',
  UsageEventScreenEnum.clinicAvailability: 'clinic_availability',
  UsageEventScreenEnum.platformAdmin: 'platform_admin',
  UsageEventScreenEnum.notifications: 'notifications',
  UsageEventScreenEnum.clinicianIntegrations: 'clinician_integrations',
  UsageEventScreenEnum.pushSettings: 'push_settings',
};

const _$UsageEventOutcomeEnumEnumMap = {
  UsageEventOutcomeEnum.none: 'none',
  UsageEventOutcomeEnum.success: 'success',
  UsageEventOutcomeEnum.cancelled: 'cancelled',
  UsageEventOutcomeEnum.network: 'network',
  UsageEventOutcomeEnum.timeout: 'timeout',
  UsageEventOutcomeEnum.validation: 'validation',
  UsageEventOutcomeEnum.permission: 'permission',
  UsageEventOutcomeEnum.unavailable: 'unavailable',
  UsageEventOutcomeEnum.conflict: 'conflict',
  UsageEventOutcomeEnum.verificationRequired: 'verification_required',
  UsageEventOutcomeEnum.unknown: 'unknown',
};

const _$UsageEventPlatformEnumEnumMap = {
  UsageEventPlatformEnum.web: 'web',
  UsageEventPlatformEnum.android: 'android',
  UsageEventPlatformEnum.ios: 'ios',
};

const _$UsageEventDeviceEnumEnumMap = {
  UsageEventDeviceEnum.mobile: 'mobile',
  UsageEventDeviceEnum.tablet: 'tablet',
  UsageEventDeviceEnum.desktop: 'desktop',
};

const _$UsageEventLanguageEnumEnumMap = {
  UsageEventLanguageEnum.en: 'en',
  UsageEventLanguageEnum.ar: 'ar',
};

const _$UsageEventModeEnumEnumMap = {
  UsageEventModeEnum.browser: 'browser',
  UsageEventModeEnum.pwa: 'pwa',
  UsageEventModeEnum.native_: 'native',
};

const _$UsageEventActionEnumEnumMap = {
  UsageEventActionEnum.signInGoogle: 'sign_in_google',
  UsageEventActionEnum.signInEmail: 'sign_in_email',
  UsageEventActionEnum.signup: 'signup',
  UsageEventActionEnum.resetPassword: 'reset_password',
  UsageEventActionEnum.verifyEmail: 'verify_email',
  UsageEventActionEnum.saveProfile: 'save_profile',
  UsageEventActionEnum.changeEmail: 'change_email',
  UsageEventActionEnum.deleteAccount: 'delete_account',
  UsageEventActionEnum.createClinic: 'create_clinic',
  UsageEventActionEnum.editClinic: 'edit_clinic',
  UsageEventActionEnum.deleteClinic: 'delete_clinic',
  UsageEventActionEnum.inviteStaff: 'invite_staff',
  UsageEventActionEnum.acceptInvite: 'accept_invite',
  UsageEventActionEnum.joinClinic: 'join_clinic',
  UsageEventActionEnum.selectClinic: 'select_clinic',
  UsageEventActionEnum.bookAppointment: 'book_appointment',
  UsageEventActionEnum.requestArrival: 'request_arrival',
  UsageEventActionEnum.confirmArrival: 'confirm_arrival',
  UsageEventActionEnum.startConsultation: 'start_consultation',
  UsageEventActionEnum.completeConsultation: 'complete_consultation',
  UsageEventActionEnum.cancelAppointment: 'cancel_appointment',
  UsageEventActionEnum.requestVideo: 'request_video',
  UsageEventActionEnum.admitVideo: 'admit_video',
  UsageEventActionEnum.joinVideo: 'join_video',
  UsageEventActionEnum.leaveVideo: 'leave_video',
  UsageEventActionEnum.muteMicrophone: 'mute_microphone',
  UsageEventActionEnum.unmuteMicrophone: 'unmute_microphone',
  UsageEventActionEnum.pauseCamera: 'pause_camera',
  UsageEventActionEnum.resumeCamera: 'resume_camera',
  UsageEventActionEnum.switchLanguage: 'switch_language',
  UsageEventActionEnum.downloadAndroid: 'download_android',
  UsageEventActionEnum.installPwa: 'install_pwa',
  UsageEventActionEnum.tutorial: 'tutorial',
  UsageEventActionEnum.browseClinics: 'browse_clinics',
  UsageEventActionEnum.filterClinics: 'filter_clinics',
  UsageEventActionEnum.viewClinic: 'view_clinic',
  UsageEventActionEnum.loadMoreClinics: 'load_more_clinics',
  UsageEventActionEnum.publishClinic: 'publish_clinic',
  UsageEventActionEnum.withdrawClinic: 'withdraw_clinic',
  UsageEventActionEnum.savePrivateProfile: 'save_private_profile',
  UsageEventActionEnum.revokeInvite: 'revoke_invite',
  UsageEventActionEnum.removeStaff: 'remove_staff',
  UsageEventActionEnum.reviewInvite: 'review_invite',
  UsageEventActionEnum.signOut: 'sign_out',
  UsageEventActionEnum.checkVerification: 'check_verification',
  UsageEventActionEnum.browseSlots: 'browse_slots',
  UsageEventActionEnum.createSlot: 'create_slot',
  UsageEventActionEnum.cancelSlot: 'cancel_slot',
  UsageEventActionEnum.viewPlatform: 'view_platform',
  UsageEventActionEnum.browsePlatformClinics: 'browse_platform_clinics',
  UsageEventActionEnum.moderateClinic: 'moderate_clinic',
  UsageEventActionEnum.viewPlatformAudit: 'view_platform_audit',
  UsageEventActionEnum.viewQueue: 'view_queue',
  UsageEventActionEnum.refreshQueue: 'refresh_queue',
  UsageEventActionEnum.viewNotifications: 'view_notifications',
  UsageEventActionEnum.refreshNotifications: 'refresh_notifications',
  UsageEventActionEnum.readNotification: 'read_notification',
  UsageEventActionEnum.openNotification: 'open_notification',
  UsageEventActionEnum.viewCalendly: 'view_calendly',
  UsageEventActionEnum.connectCalendly: 'connect_calendly',
  UsageEventActionEnum.completeCalendly: 'complete_calendly',
  UsageEventActionEnum.disconnectCalendly: 'disconnect_calendly',
  UsageEventActionEnum.viewPushSettings: 'view_push_settings',
  UsageEventActionEnum.enablePush: 'enable_push',
  UsageEventActionEnum.disablePush: 'disable_push',
  UsageEventActionEnum.testPush: 'test_push',
};

const _$UsageEventCampaignEnumEnumMap = {
  UsageEventCampaignEnum.mvpLaunch: 'mvp_launch',
  UsageEventCampaignEnum.scheduledVideo: 'scheduled_video',
  UsageEventCampaignEnum.notifications: 'notifications',
  UsageEventCampaignEnum.calendly: 'calendly',
  UsageEventCampaignEnum.onDemand: 'on_demand',
};
