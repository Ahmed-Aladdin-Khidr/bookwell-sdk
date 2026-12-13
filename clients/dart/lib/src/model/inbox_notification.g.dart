// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'inbox_notification.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$InboxNotificationCWProxy {
  InboxNotification id(int id);

  InboxNotification kind(InboxNotificationKindEnum kind);

  InboxNotification occurredAt(int occurredAt);

  InboxNotification readAt(int? readAt);

  InboxNotification clinic(NotificationClinic clinic);

  InboxNotification appointmentId(String appointmentId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `InboxNotification(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// InboxNotification(...).copyWith(id: 12, name: "My name")
  /// ```
  InboxNotification call({
    int id,
    InboxNotificationKindEnum kind,
    int occurredAt,
    int? readAt,
    NotificationClinic clinic,
    String appointmentId,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfInboxNotification.copyWith(...)` or call `instanceOfInboxNotification.copyWith.fieldName(value)` for a single field.
class _$InboxNotificationCWProxyImpl implements _$InboxNotificationCWProxy {
  const _$InboxNotificationCWProxyImpl(this._value);

  final InboxNotification _value;

  @override
  InboxNotification id(int id) => call(id: id);

  @override
  InboxNotification kind(InboxNotificationKindEnum kind) => call(kind: kind);

  @override
  InboxNotification occurredAt(int occurredAt) => call(occurredAt: occurredAt);

  @override
  InboxNotification readAt(int? readAt) => call(readAt: readAt);

  @override
  InboxNotification clinic(NotificationClinic clinic) => call(clinic: clinic);

  @override
  InboxNotification appointmentId(String appointmentId) =>
      call(appointmentId: appointmentId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `InboxNotification(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// InboxNotification(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  InboxNotification call({
    Object? id = const $CopyWithPlaceholder(),
    Object? kind = const $CopyWithPlaceholder(),
    Object? occurredAt = const $CopyWithPlaceholder(),
    Object? readAt = const $CopyWithPlaceholder(),
    Object? clinic = const $CopyWithPlaceholder(),
    Object? appointmentId = const $CopyWithPlaceholder(),
  }) {
    return InboxNotification(
      id: id == const $CopyWithPlaceholder() || id == null
          ? _value.id
          // ignore: cast_nullable_to_non_nullable
          : id as int,
      kind: kind == const $CopyWithPlaceholder() || kind == null
          ? _value.kind
          // ignore: cast_nullable_to_non_nullable
          : kind as InboxNotificationKindEnum,
      occurredAt:
          occurredAt == const $CopyWithPlaceholder() || occurredAt == null
          ? _value.occurredAt
          // ignore: cast_nullable_to_non_nullable
          : occurredAt as int,
      readAt: readAt == const $CopyWithPlaceholder()
          ? _value.readAt
          // ignore: cast_nullable_to_non_nullable
          : readAt as int?,
      clinic: clinic == const $CopyWithPlaceholder() || clinic == null
          ? _value.clinic
          // ignore: cast_nullable_to_non_nullable
          : clinic as NotificationClinic,
      appointmentId:
          appointmentId == const $CopyWithPlaceholder() || appointmentId == null
          ? _value.appointmentId
          // ignore: cast_nullable_to_non_nullable
          : appointmentId as String,
    );
  }
}

extension $InboxNotificationCopyWith on InboxNotification {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfInboxNotification.copyWith(...)` or `instanceOfInboxNotification.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$InboxNotificationCWProxy get copyWith =>
      _$InboxNotificationCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

InboxNotification _$InboxNotificationFromJson(Map<String, dynamic> json) =>
    $checkedCreate('InboxNotification', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'id',
          'kind',
          'occurredAt',
          'readAt',
          'clinic',
          'appointmentId',
        ],
      );
      final val = InboxNotification(
        id: $checkedConvert('id', (v) => (v as num).toInt()),
        kind: $checkedConvert(
          'kind',
          (v) => $enumDecode(_$InboxNotificationKindEnumEnumMap, v),
        ),
        occurredAt: $checkedConvert('occurredAt', (v) => (v as num).toInt()),
        readAt: $checkedConvert('readAt', (v) => (v as num?)?.toInt()),
        clinic: $checkedConvert(
          'clinic',
          (v) => NotificationClinic.fromJson(v as Map<String, dynamic>),
        ),
        appointmentId: $checkedConvert('appointmentId', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$InboxNotificationToJson(InboxNotification instance) =>
    <String, dynamic>{
      'id': instance.id,
      'kind': _$InboxNotificationKindEnumEnumMap[instance.kind]!,
      'occurredAt': instance.occurredAt,
      'readAt': instance.readAt,
      'clinic': instance.clinic.toJson(),
      'appointmentId': instance.appointmentId,
    };

const _$InboxNotificationKindEnumEnumMap = {
  InboxNotificationKindEnum.appointmentBooked: 'appointment_booked',
  InboxNotificationKindEnum.arrivalRequested: 'arrival_requested',
  InboxNotificationKindEnum.patientCheckedIn: 'patient_checked_in',
  InboxNotificationKindEnum.consultationStarted: 'consultation_started',
  InboxNotificationKindEnum.consultationCompleted: 'consultation_completed',
  InboxNotificationKindEnum.appointmentCancelled: 'appointment_cancelled',
  InboxNotificationKindEnum.videoRequested: 'video_requested',
  InboxNotificationKindEnum.videoAdmitted: 'video_admitted',
};
