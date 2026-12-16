// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'staff_appointment.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$StaffAppointmentCWProxy {
  StaffAppointment appointment(PatientAppointment appointment);

  StaffAppointment patient(AppointmentPatientContact patient);

  StaffAppointment canApproveBooking(bool? canApproveBooking);

  StaffAppointment canManageConsultation(bool? canManageConsultation);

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
    bool? canApproveBooking,
    bool? canManageConsultation,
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
  StaffAppointment canApproveBooking(bool? canApproveBooking) =>
      call(canApproveBooking: canApproveBooking);

  @override
  StaffAppointment canManageConsultation(bool? canManageConsultation) =>
      call(canManageConsultation: canManageConsultation);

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
    Object? canApproveBooking = const $CopyWithPlaceholder(),
    Object? canManageConsultation = const $CopyWithPlaceholder(),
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
      canApproveBooking: canApproveBooking == const $CopyWithPlaceholder()
          ? _value.canApproveBooking
          // ignore: cast_nullable_to_non_nullable
          : canApproveBooking as bool?,
      canManageConsultation:
          canManageConsultation == const $CopyWithPlaceholder()
          ? _value.canManageConsultation
          // ignore: cast_nullable_to_non_nullable
          : canManageConsultation as bool?,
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

StaffAppointment _$StaffAppointmentFromJson(Map<String, dynamic> json) =>
    $checkedCreate('StaffAppointment', json, ($checkedConvert) {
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
        canApproveBooking: $checkedConvert(
          'canApproveBooking',
          (v) => v as bool?,
        ),
        canManageConsultation: $checkedConvert(
          'canManageConsultation',
          (v) => v as bool?,
        ),
      );
      return val;
    });

Map<String, dynamic> _$StaffAppointmentToJson(StaffAppointment instance) =>
    <String, dynamic>{
      'appointment': instance.appointment.toJson(),
      'patient': instance.patient.toJson(),
      'canApproveBooking': ?instance.canApproveBooking,
      'canManageConsultation': ?instance.canManageConsultation,
    };
