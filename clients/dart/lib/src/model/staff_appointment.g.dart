// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'staff_appointment.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$StaffAppointmentCWProxy {
  StaffAppointment appointment(PatientAppointment appointment);

  StaffAppointment patient(AppointmentPatientContact patient);

  StaffAppointment canManageConsultation(bool? canManageConsultation);

  StaffAppointment canConfirmBooking(bool? canConfirmBooking);

  StaffAppointment canRejectBooking(bool? canRejectBooking);

  StaffAppointment queueRank(int? queueRank);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `StaffAppointment(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// StaffAppointment(...).copyWith(id: 12, name: "My name")
  /// ```
  StaffAppointment call({
    PatientAppointment appointment,
    AppointmentPatientContact patient,
    bool? canManageConsultation,
    bool? canConfirmBooking,
    bool? canRejectBooking,
    int? queueRank,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfStaffAppointment.copyWith(...)` or call `instanceOfStaffAppointment.copyWith.fieldName(value)` for a single field.
class _$StaffAppointmentCWProxyImpl implements _$StaffAppointmentCWProxy {
  const _$StaffAppointmentCWProxyImpl(this._value);

  final StaffAppointment _value;

  @override
  StaffAppointment appointment(PatientAppointment appointment) =>
      call(appointment: appointment);

  @override
  StaffAppointment patient(AppointmentPatientContact patient) =>
      call(patient: patient);

  @override
  StaffAppointment canManageConsultation(bool? canManageConsultation) =>
      call(canManageConsultation: canManageConsultation);

  @override
  StaffAppointment canConfirmBooking(bool? canConfirmBooking) =>
      call(canConfirmBooking: canConfirmBooking);

  @override
  StaffAppointment canRejectBooking(bool? canRejectBooking) =>
      call(canRejectBooking: canRejectBooking);

  @override
  StaffAppointment queueRank(int? queueRank) => call(queueRank: queueRank);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `StaffAppointment(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// StaffAppointment(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  StaffAppointment call({
    Object? appointment = const $CopyWithPlaceholder(),
    Object? patient = const $CopyWithPlaceholder(),
    Object? canManageConsultation = const $CopyWithPlaceholder(),
    Object? canConfirmBooking = const $CopyWithPlaceholder(),
    Object? canRejectBooking = const $CopyWithPlaceholder(),
    Object? queueRank = const $CopyWithPlaceholder(),
  }) {
    return StaffAppointment(
      appointment:
          appointment == const $CopyWithPlaceholder() || appointment == null
          ? _value.appointment
          // ignore: cast_nullable_to_non_nullable
          : appointment as PatientAppointment,
      patient: patient == const $CopyWithPlaceholder() || patient == null
          ? _value.patient
          // ignore: cast_nullable_to_non_nullable
          : patient as AppointmentPatientContact,
      canManageConsultation:
          canManageConsultation == const $CopyWithPlaceholder()
          ? _value.canManageConsultation
          // ignore: cast_nullable_to_non_nullable
          : canManageConsultation as bool?,
      canConfirmBooking: canConfirmBooking == const $CopyWithPlaceholder()
          ? _value.canConfirmBooking
          // ignore: cast_nullable_to_non_nullable
          : canConfirmBooking as bool?,
      canRejectBooking: canRejectBooking == const $CopyWithPlaceholder()
          ? _value.canRejectBooking
          // ignore: cast_nullable_to_non_nullable
          : canRejectBooking as bool?,
      queueRank: queueRank == const $CopyWithPlaceholder()
          ? _value.queueRank
          // ignore: cast_nullable_to_non_nullable
          : queueRank as int?,
    );
  }
}

extension $StaffAppointmentCopyWith on StaffAppointment {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfStaffAppointment.copyWith(...)` or `instanceOfStaffAppointment.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$StaffAppointmentCWProxy get copyWith => _$StaffAppointmentCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

StaffAppointment _$StaffAppointmentFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('StaffAppointment', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['appointment', 'patient']);
  final val = StaffAppointment(
    appointment: $checkedConvert(
      'appointment',
      (v) => PatientAppointment.fromJson(v as Map<String, dynamic>),
    ),
    patient: $checkedConvert(
      'patient',
      (v) => AppointmentPatientContact.fromJson(v as Map<String, dynamic>),
    ),
    canManageConsultation: $checkedConvert(
      'canManageConsultation',
      (v) => v as bool?,
    ),
    canConfirmBooking: $checkedConvert('canConfirmBooking', (v) => v as bool?),
    canRejectBooking: $checkedConvert('canRejectBooking', (v) => v as bool?),
    queueRank: $checkedConvert('queueRank', (v) => (v as num?)?.toInt()),
  );
  return val;
});

Map<String, dynamic> _$StaffAppointmentToJson(StaffAppointment instance) =>
    <String, dynamic>{
      'appointment': instance.appointment.toJson(),
      'patient': instance.patient.toJson(),
      'canManageConsultation': ?instance.canManageConsultation,
      'canConfirmBooking': ?instance.canConfirmBooking,
      'canRejectBooking': ?instance.canRejectBooking,
      'queueRank': ?instance.queueRank,
    };
