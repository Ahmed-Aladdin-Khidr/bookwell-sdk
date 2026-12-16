// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'patient_appointment.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PatientAppointmentCWProxy {
  PatientAppointment id(String id);

  PatientAppointment slotId(String slotId);

  PatientAppointment clinic(AppointmentClinic clinic);

  PatientAppointment practitioner(AppointmentPractitioner practitioner);

  PatientAppointment startsAt(int startsAt);

  PatientAppointment endsAt(int endsAt);

  PatientAppointment kind(PatientAppointmentKindEnum kind);

  PatientAppointment status(PatientAppointmentStatusEnum status);

  PatientAppointment arrivalRequestedAt(int? arrivalRequestedAt);

  PatientAppointment checkedInAt(int? checkedInAt);

  PatientAppointment practitionerAvailable(bool practitionerAvailable);

  PatientAppointment bookingConfirmedAt(int? bookingConfirmedAt);

  PatientAppointment cancellation(ClinicCancellation? cancellation);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PatientAppointment(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PatientAppointment(...).copyWith(id: 12, name: "My name")
  /// ```
  PatientAppointment call({
    String id,
    String slotId,
    AppointmentClinic clinic,
    AppointmentPractitioner practitioner,
    int startsAt,
    int endsAt,
    PatientAppointmentKindEnum kind,
    PatientAppointmentStatusEnum status,
    int? arrivalRequestedAt,
    int? checkedInAt,
    bool practitionerAvailable,
    int? bookingConfirmedAt,
    ClinicCancellation? cancellation,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPatientAppointment.copyWith(...)` or call `instanceOfPatientAppointment.copyWith.fieldName(value)` for a single field.
class _$PatientAppointmentCWProxyImpl implements _$PatientAppointmentCWProxy {
  const _$PatientAppointmentCWProxyImpl(this._value);

  final PatientAppointment _value;

  @override
  PatientAppointment id(String id) => call(id: id);

  @override
  PatientAppointment slotId(String slotId) => call(slotId: slotId);

  @override
  PatientAppointment clinic(AppointmentClinic clinic) => call(clinic: clinic);

  @override
  PatientAppointment practitioner(AppointmentPractitioner practitioner) =>
      call(practitioner: practitioner);

  @override
  PatientAppointment startsAt(int startsAt) => call(startsAt: startsAt);

  @override
  PatientAppointment endsAt(int endsAt) => call(endsAt: endsAt);

  @override
  PatientAppointment kind(PatientAppointmentKindEnum kind) => call(kind: kind);

  @override
  PatientAppointment status(PatientAppointmentStatusEnum status) =>
      call(status: status);

  @override
  PatientAppointment arrivalRequestedAt(int? arrivalRequestedAt) =>
      call(arrivalRequestedAt: arrivalRequestedAt);

  @override
  PatientAppointment checkedInAt(int? checkedInAt) =>
      call(checkedInAt: checkedInAt);

  @override
  PatientAppointment practitionerAvailable(bool practitionerAvailable) =>
      call(practitionerAvailable: practitionerAvailable);

  @override
  PatientAppointment bookingConfirmedAt(int? bookingConfirmedAt) =>
      call(bookingConfirmedAt: bookingConfirmedAt);

  @override
  PatientAppointment cancellation(ClinicCancellation? cancellation) =>
      call(cancellation: cancellation);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PatientAppointment(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PatientAppointment(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PatientAppointment call({
    Object? id = const $CopyWithPlaceholder(),
    Object? slotId = const $CopyWithPlaceholder(),
    Object? clinic = const $CopyWithPlaceholder(),
    Object? practitioner = const $CopyWithPlaceholder(),
    Object? startsAt = const $CopyWithPlaceholder(),
    Object? endsAt = const $CopyWithPlaceholder(),
    Object? kind = const $CopyWithPlaceholder(),
    Object? status = const $CopyWithPlaceholder(),
    Object? arrivalRequestedAt = const $CopyWithPlaceholder(),
    Object? checkedInAt = const $CopyWithPlaceholder(),
    Object? practitionerAvailable = const $CopyWithPlaceholder(),
    Object? bookingConfirmedAt = const $CopyWithPlaceholder(),
    Object? cancellation = const $CopyWithPlaceholder(),
  }) {
    return PatientAppointment(
      id: id == const $CopyWithPlaceholder() || id == null
          ? _value.id
          // ignore: cast_nullable_to_non_nullable
          : id as String,
      slotId: slotId == const $CopyWithPlaceholder() || slotId == null
          ? _value.slotId
          // ignore: cast_nullable_to_non_nullable
          : slotId as String,
      clinic: clinic == const $CopyWithPlaceholder() || clinic == null
          ? _value.clinic
          // ignore: cast_nullable_to_non_nullable
          : clinic as AppointmentClinic,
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
      kind: kind == const $CopyWithPlaceholder() || kind == null
          ? _value.kind
          // ignore: cast_nullable_to_non_nullable
          : kind as PatientAppointmentKindEnum,
      status: status == const $CopyWithPlaceholder() || status == null
          ? _value.status
          // ignore: cast_nullable_to_non_nullable
          : status as PatientAppointmentStatusEnum,
      arrivalRequestedAt: arrivalRequestedAt == const $CopyWithPlaceholder()
          ? _value.arrivalRequestedAt
          // ignore: cast_nullable_to_non_nullable
          : arrivalRequestedAt as int?,
      checkedInAt: checkedInAt == const $CopyWithPlaceholder()
          ? _value.checkedInAt
          // ignore: cast_nullable_to_non_nullable
          : checkedInAt as int?,
      practitionerAvailable:
          practitionerAvailable == const $CopyWithPlaceholder() ||
              practitionerAvailable == null
          ? _value.practitionerAvailable
          // ignore: cast_nullable_to_non_nullable
          : practitionerAvailable as bool,
      bookingConfirmedAt: bookingConfirmedAt == const $CopyWithPlaceholder()
          ? _value.bookingConfirmedAt
          // ignore: cast_nullable_to_non_nullable
          : bookingConfirmedAt as int?,
      cancellation: cancellation == const $CopyWithPlaceholder()
          ? _value.cancellation
          // ignore: cast_nullable_to_non_nullable
          : cancellation as ClinicCancellation?,
    );
  }
}

extension $PatientAppointmentCopyWith on PatientAppointment {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPatientAppointment.copyWith(...)` or `instanceOfPatientAppointment.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PatientAppointmentCWProxy get copyWith =>
      _$PatientAppointmentCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PatientAppointment _$PatientAppointmentFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PatientAppointment', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'id',
          'slotId',
          'clinic',
          'practitioner',
          'startsAt',
          'endsAt',
          'kind',
          'status',
          'practitionerAvailable',
        ],
      );
      final val = PatientAppointment(
        id: $checkedConvert('id', (v) => v as String),
        slotId: $checkedConvert('slotId', (v) => v as String),
        clinic: $checkedConvert(
          'clinic',
          (v) => AppointmentClinic.fromJson(v as Map<String, dynamic>),
        ),
        practitioner: $checkedConvert(
          'practitioner',
          (v) => AppointmentPractitioner.fromJson(v as Map<String, dynamic>),
        ),
        startsAt: $checkedConvert('startsAt', (v) => (v as num).toInt()),
        endsAt: $checkedConvert('endsAt', (v) => (v as num).toInt()),
        kind: $checkedConvert(
          'kind',
          (v) => $enumDecode(_$PatientAppointmentKindEnumEnumMap, v),
        ),
        status: $checkedConvert(
          'status',
          (v) => $enumDecode(_$PatientAppointmentStatusEnumEnumMap, v),
        ),
        arrivalRequestedAt: $checkedConvert(
          'arrivalRequestedAt',
          (v) => (v as num?)?.toInt(),
        ),
        checkedInAt: $checkedConvert(
          'checkedInAt',
          (v) => (v as num?)?.toInt(),
        ),
        practitionerAvailable: $checkedConvert(
          'practitionerAvailable',
          (v) => v as bool,
        ),
        bookingConfirmedAt: $checkedConvert(
          'bookingConfirmedAt',
          (v) => (v as num?)?.toInt(),
        ),
        cancellation: $checkedConvert(
          'cancellation',
          (v) => v == null
              ? null
              : ClinicCancellation.fromJson(v as Map<String, dynamic>),
        ),
      );
      return val;
    });

Map<String, dynamic> _$PatientAppointmentToJson(PatientAppointment instance) =>
    <String, dynamic>{
      'id': instance.id,
      'slotId': instance.slotId,
      'clinic': instance.clinic.toJson(),
      'practitioner': instance.practitioner.toJson(),
      'startsAt': instance.startsAt,
      'endsAt': instance.endsAt,
      'kind': _$PatientAppointmentKindEnumEnumMap[instance.kind]!,
      'status': _$PatientAppointmentStatusEnumEnumMap[instance.status]!,
      'arrivalRequestedAt': ?instance.arrivalRequestedAt,
      'checkedInAt': ?instance.checkedInAt,
      'practitionerAvailable': instance.practitionerAvailable,
      'bookingConfirmedAt': ?instance.bookingConfirmedAt,
      'cancellation': ?instance.cancellation?.toJson(),
    };

const _$PatientAppointmentKindEnumEnumMap = {
  PatientAppointmentKindEnum.clinic: 'clinic',
  PatientAppointmentKindEnum.video: 'video',
};

const _$PatientAppointmentStatusEnumEnumMap = {
  PatientAppointmentStatusEnum.scheduled: 'scheduled',
  PatientAppointmentStatusEnum.checkedIn: 'checked_in',
  PatientAppointmentStatusEnum.inConsultation: 'in_consultation',
  PatientAppointmentStatusEnum.completed: 'completed',
  PatientAppointmentStatusEnum.cancelled: 'cancelled',
  PatientAppointmentStatusEnum.noShow: 'no_show',
};
