// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'office_appointment.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$OfficeAppointmentCWProxy {
  OfficeAppointment id(String id);

  OfficeAppointment clinicId(int clinicId);

  OfficeAppointment slotId(String slotId);

  OfficeAppointment source_(OfficeAppointmentSource_Enum source_);

  OfficeAppointment contact(ClinicPatientContact contact);

  OfficeAppointment practitioner(AppointmentPractitioner practitioner);

  OfficeAppointment startsAt(int startsAt);

  OfficeAppointment endsAt(int endsAt);

  OfficeAppointment timezone(String timezone);

  OfficeAppointment status(OfficeAppointmentStatusEnum status);

  OfficeAppointment bookingConfirmedAt(int? bookingConfirmedAt);

  OfficeAppointment checkedInAt(int? checkedInAt);

  OfficeAppointment queueRank(int? queueRank);

  OfficeAppointment canManageConsultation(bool canManageConsultation);

  OfficeAppointment cancellation(ClinicCancellation? cancellation);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `OfficeAppointment(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// OfficeAppointment(...).copyWith(id: 12, name: "My name")
  /// ```
  OfficeAppointment call({
    String id,
    int clinicId,
    String slotId,
    OfficeAppointmentSource_Enum source_,
    ClinicPatientContact contact,
    AppointmentPractitioner practitioner,
    int startsAt,
    int endsAt,
    String timezone,
    OfficeAppointmentStatusEnum status,
    int? bookingConfirmedAt,
    int? checkedInAt,
    int? queueRank,
    bool canManageConsultation,
    ClinicCancellation? cancellation,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfOfficeAppointment.copyWith(...)` or call `instanceOfOfficeAppointment.copyWith.fieldName(value)` for a single field.
class _$OfficeAppointmentCWProxyImpl implements _$OfficeAppointmentCWProxy {
  const _$OfficeAppointmentCWProxyImpl(this._value);

  final OfficeAppointment _value;

  @override
  OfficeAppointment id(String id) => call(id: id);

  @override
  OfficeAppointment clinicId(int clinicId) => call(clinicId: clinicId);

  @override
  OfficeAppointment slotId(String slotId) => call(slotId: slotId);

  @override
  OfficeAppointment source_(OfficeAppointmentSource_Enum source_) =>
      call(source_: source_);

  @override
  OfficeAppointment contact(ClinicPatientContact contact) =>
      call(contact: contact);

  @override
  OfficeAppointment practitioner(AppointmentPractitioner practitioner) =>
      call(practitioner: practitioner);

  @override
  OfficeAppointment startsAt(int startsAt) => call(startsAt: startsAt);

  @override
  OfficeAppointment endsAt(int endsAt) => call(endsAt: endsAt);

  @override
  OfficeAppointment timezone(String timezone) => call(timezone: timezone);

  @override
  OfficeAppointment status(OfficeAppointmentStatusEnum status) =>
      call(status: status);

  @override
  OfficeAppointment bookingConfirmedAt(int? bookingConfirmedAt) =>
      call(bookingConfirmedAt: bookingConfirmedAt);

  @override
  OfficeAppointment checkedInAt(int? checkedInAt) =>
      call(checkedInAt: checkedInAt);

  @override
  OfficeAppointment queueRank(int? queueRank) => call(queueRank: queueRank);

  @override
  OfficeAppointment canManageConsultation(bool canManageConsultation) =>
      call(canManageConsultation: canManageConsultation);

  @override
  OfficeAppointment cancellation(ClinicCancellation? cancellation) =>
      call(cancellation: cancellation);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `OfficeAppointment(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// OfficeAppointment(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  OfficeAppointment call({
    Object? id = const $CopyWithPlaceholder(),
    Object? clinicId = const $CopyWithPlaceholder(),
    Object? slotId = const $CopyWithPlaceholder(),
    Object? source_ = const $CopyWithPlaceholder(),
    Object? contact = const $CopyWithPlaceholder(),
    Object? practitioner = const $CopyWithPlaceholder(),
    Object? startsAt = const $CopyWithPlaceholder(),
    Object? endsAt = const $CopyWithPlaceholder(),
    Object? timezone = const $CopyWithPlaceholder(),
    Object? status = const $CopyWithPlaceholder(),
    Object? bookingConfirmedAt = const $CopyWithPlaceholder(),
    Object? checkedInAt = const $CopyWithPlaceholder(),
    Object? queueRank = const $CopyWithPlaceholder(),
    Object? canManageConsultation = const $CopyWithPlaceholder(),
    Object? cancellation = const $CopyWithPlaceholder(),
  }) {
    return OfficeAppointment(
      id: id == const $CopyWithPlaceholder() || id == null
          ? _value.id
          // ignore: cast_nullable_to_non_nullable
          : id as String,
      clinicId: clinicId == const $CopyWithPlaceholder() || clinicId == null
          ? _value.clinicId
          // ignore: cast_nullable_to_non_nullable
          : clinicId as int,
      slotId: slotId == const $CopyWithPlaceholder() || slotId == null
          ? _value.slotId
          // ignore: cast_nullable_to_non_nullable
          : slotId as String,
      source_: source_ == const $CopyWithPlaceholder() || source_ == null
          ? _value.source_
          // ignore: cast_nullable_to_non_nullable
          : source_ as OfficeAppointmentSource_Enum,
      contact: contact == const $CopyWithPlaceholder() || contact == null
          ? _value.contact
          // ignore: cast_nullable_to_non_nullable
          : contact as ClinicPatientContact,
      practitioner:
          practitioner == const $CopyWithPlaceholder() || practitioner == null
          ? _value.practitioner
          // ignore: cast_nullable_to_non_nullable
          : practitioner as AppointmentPractitioner,
      startsAt: startsAt == const $CopyWithPlaceholder() || startsAt == null
          ? _value.startsAt
          // ignore: cast_nullable_to_non_nullable
          : startsAt as int,
      endsAt: endsAt == const $CopyWithPlaceholder() || endsAt == null
          ? _value.endsAt
          // ignore: cast_nullable_to_non_nullable
          : endsAt as int,
      timezone: timezone == const $CopyWithPlaceholder() || timezone == null
          ? _value.timezone
          // ignore: cast_nullable_to_non_nullable
          : timezone as String,
      status: status == const $CopyWithPlaceholder() || status == null
          ? _value.status
          // ignore: cast_nullable_to_non_nullable
          : status as OfficeAppointmentStatusEnum,
      bookingConfirmedAt: bookingConfirmedAt == const $CopyWithPlaceholder()
          ? _value.bookingConfirmedAt
          // ignore: cast_nullable_to_non_nullable
          : bookingConfirmedAt as int?,
      checkedInAt: checkedInAt == const $CopyWithPlaceholder()
          ? _value.checkedInAt
          // ignore: cast_nullable_to_non_nullable
          : checkedInAt as int?,
      queueRank: queueRank == const $CopyWithPlaceholder()
          ? _value.queueRank
          // ignore: cast_nullable_to_non_nullable
          : queueRank as int?,
      canManageConsultation:
          canManageConsultation == const $CopyWithPlaceholder() ||
              canManageConsultation == null
          ? _value.canManageConsultation
          // ignore: cast_nullable_to_non_nullable
          : canManageConsultation as bool,
      cancellation: cancellation == const $CopyWithPlaceholder()
          ? _value.cancellation
          // ignore: cast_nullable_to_non_nullable
          : cancellation as ClinicCancellation?,
    );
  }
}

extension $OfficeAppointmentCopyWith on OfficeAppointment {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfOfficeAppointment.copyWith(...)` or `instanceOfOfficeAppointment.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$OfficeAppointmentCWProxy get copyWith =>
      _$OfficeAppointmentCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

OfficeAppointment _$OfficeAppointmentFromJson(Map<String, dynamic> json) =>
    $checkedCreate('OfficeAppointment', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'id',
          'clinicId',
          'slotId',
          'source',
          'contact',
          'practitioner',
          'startsAt',
          'endsAt',
          'timezone',
          'status',
          'bookingConfirmedAt',
          'checkedInAt',
          'canManageConsultation',
        ],
      );
      final val = OfficeAppointment(
        id: $checkedConvert('id', (v) => v as String),
        clinicId: $checkedConvert('clinicId', (v) => (v as num).toInt()),
        slotId: $checkedConvert('slotId', (v) => v as String),
        source_: $checkedConvert(
          'source',
          (v) => $enumDecode(_$OfficeAppointmentSource_EnumEnumMap, v),
        ),
        contact: $checkedConvert(
          'contact',
          (v) => ClinicPatientContact.fromJson(v as Map<String, dynamic>),
        ),
        practitioner: $checkedConvert(
          'practitioner',
          (v) => AppointmentPractitioner.fromJson(v as Map<String, dynamic>),
        ),
        startsAt: $checkedConvert('startsAt', (v) => (v as num).toInt()),
        endsAt: $checkedConvert('endsAt', (v) => (v as num).toInt()),
        timezone: $checkedConvert('timezone', (v) => v as String),
        status: $checkedConvert(
          'status',
          (v) => $enumDecode(_$OfficeAppointmentStatusEnumEnumMap, v),
        ),
        bookingConfirmedAt: $checkedConvert(
          'bookingConfirmedAt',
          (v) => (v as num?)?.toInt(),
        ),
        checkedInAt: $checkedConvert(
          'checkedInAt',
          (v) => (v as num?)?.toInt(),
        ),
        queueRank: $checkedConvert('queueRank', (v) => (v as num?)?.toInt()),
        canManageConsultation: $checkedConvert(
          'canManageConsultation',
          (v) => v as bool,
        ),
        cancellation: $checkedConvert(
          'cancellation',
          (v) => v == null
              ? null
              : ClinicCancellation.fromJson(v as Map<String, dynamic>),
        ),
      );
      return val;
    }, fieldKeyMap: const {'source_': 'source'});

Map<String, dynamic> _$OfficeAppointmentToJson(OfficeAppointment instance) =>
    <String, dynamic>{
      'id': instance.id,
      'clinicId': instance.clinicId,
      'slotId': instance.slotId,
      'source': _$OfficeAppointmentSource_EnumEnumMap[instance.source_]!,
      'contact': instance.contact.toJson(),
      'practitioner': instance.practitioner.toJson(),
      'startsAt': instance.startsAt,
      'endsAt': instance.endsAt,
      'timezone': instance.timezone,
      'status': _$OfficeAppointmentStatusEnumEnumMap[instance.status]!,
      'bookingConfirmedAt': instance.bookingConfirmedAt,
      'checkedInAt': instance.checkedInAt,
      'queueRank': ?instance.queueRank,
      'canManageConsultation': instance.canManageConsultation,
      'cancellation': ?instance.cancellation?.toJson(),
    };

const _$OfficeAppointmentSource_EnumEnumMap = {
  OfficeAppointmentSource_Enum.office: 'office',
  OfficeAppointmentSource_Enum.walkIn: 'walk_in',
};

const _$OfficeAppointmentStatusEnumEnumMap = {
  OfficeAppointmentStatusEnum.scheduled: 'scheduled',
  OfficeAppointmentStatusEnum.checkedIn: 'checked_in',
  OfficeAppointmentStatusEnum.inConsultation: 'in_consultation',
  OfficeAppointmentStatusEnum.completed: 'completed',
  OfficeAppointmentStatusEnum.cancelled: 'cancelled',
  OfficeAppointmentStatusEnum.noShow: 'no_show',
};
