// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'patient_appointment_page.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PatientAppointmentPageCWProxy {
  PatientAppointmentPage appointments(List<PatientAppointment> appointments);

  PatientAppointmentPage nextAfter(String? nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PatientAppointmentPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PatientAppointmentPage(...).copyWith(id: 12, name: "My name")
  /// ```
  PatientAppointmentPage call({
    List<PatientAppointment> appointments,
    String? nextAfter,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPatientAppointmentPage.copyWith(...)` or call `instanceOfPatientAppointmentPage.copyWith.fieldName(value)` for a single field.
class _$PatientAppointmentPageCWProxyImpl
    implements _$PatientAppointmentPageCWProxy {
  const _$PatientAppointmentPageCWProxyImpl(this._value);

  final PatientAppointmentPage _value;

  @override
  PatientAppointmentPage appointments(List<PatientAppointment> appointments) =>
      call(appointments: appointments);

  @override
  PatientAppointmentPage nextAfter(String? nextAfter) =>
      call(nextAfter: nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PatientAppointmentPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PatientAppointmentPage(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PatientAppointmentPage call({
    Object? appointments = const $CopyWithPlaceholder(),
    Object? nextAfter = const $CopyWithPlaceholder(),
  }) {
    return PatientAppointmentPage(
      appointments:
          appointments == const $CopyWithPlaceholder() || appointments == null
          ? _value.appointments
          // ignore: cast_nullable_to_non_nullable
          : appointments as List<PatientAppointment>,
      nextAfter: nextAfter == const $CopyWithPlaceholder()
          ? _value.nextAfter
          // ignore: cast_nullable_to_non_nullable
          : nextAfter as String?,
    );
  }
}

extension $PatientAppointmentPageCopyWith on PatientAppointmentPage {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPatientAppointmentPage.copyWith(...)` or `instanceOfPatientAppointmentPage.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PatientAppointmentPageCWProxy get copyWith =>
      _$PatientAppointmentPageCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PatientAppointmentPage _$PatientAppointmentPageFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('PatientAppointmentPage', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['appointments', 'nextAfter']);
  final val = PatientAppointmentPage(
    appointments: $checkedConvert(
      'appointments',
      (v) => (v as List<dynamic>)
          .map((e) => PatientAppointment.fromJson(e as Map<String, dynamic>))
          .toList(),
    ),
    nextAfter: $checkedConvert('nextAfter', (v) => v as String?),
  );
  return val;
});

Map<String, dynamic> _$PatientAppointmentPageToJson(
  PatientAppointmentPage instance,
) => <String, dynamic>{
  'appointments': instance.appointments.map((e) => e.toJson()).toList(),
  'nextAfter': instance.nextAfter,
};
