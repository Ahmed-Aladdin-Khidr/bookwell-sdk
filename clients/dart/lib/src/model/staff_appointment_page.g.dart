// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'staff_appointment_page.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$StaffAppointmentPageCWProxy {
  StaffAppointmentPage appointments(List<StaffAppointment> appointments);

  StaffAppointmentPage nextAfter(String? nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `StaffAppointmentPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// StaffAppointmentPage(...).copyWith(id: 12, name: "My name")
  /// ```
  StaffAppointmentPage call({
    List<StaffAppointment> appointments,
    String? nextAfter,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfStaffAppointmentPage.copyWith(...)` or call `instanceOfStaffAppointmentPage.copyWith.fieldName(value)` for a single field.
class _$StaffAppointmentPageCWProxyImpl
    implements _$StaffAppointmentPageCWProxy {
  const _$StaffAppointmentPageCWProxyImpl(this._value);

  final StaffAppointmentPage _value;

  @override
  StaffAppointmentPage appointments(List<StaffAppointment> appointments) =>
      call(appointments: appointments);

  @override
  StaffAppointmentPage nextAfter(String? nextAfter) =>
      call(nextAfter: nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `StaffAppointmentPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// StaffAppointmentPage(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  StaffAppointmentPage call({
    Object? appointments = const $CopyWithPlaceholder(),
    Object? nextAfter = const $CopyWithPlaceholder(),
  }) {
    return StaffAppointmentPage(
      appointments:
          appointments == const $CopyWithPlaceholder() || appointments == null
          ? _value.appointments
          // ignore: cast_nullable_to_non_nullable
          : appointments as List<StaffAppointment>,
      nextAfter: nextAfter == const $CopyWithPlaceholder()
          ? _value.nextAfter
          // ignore: cast_nullable_to_non_nullable
          : nextAfter as String?,
    );
  }
}

extension $StaffAppointmentPageCopyWith on StaffAppointmentPage {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfStaffAppointmentPage.copyWith(...)` or `instanceOfStaffAppointmentPage.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$StaffAppointmentPageCWProxy get copyWith =>
      _$StaffAppointmentPageCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

StaffAppointmentPage _$StaffAppointmentPageFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('StaffAppointmentPage', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['appointments', 'nextAfter']);
  final val = StaffAppointmentPage(
    appointments: $checkedConvert(
      'appointments',
      (v) => (v as List<dynamic>)
          .map((e) => StaffAppointment.fromJson(e as Map<String, dynamic>))
          .toList(),
    ),
    nextAfter: $checkedConvert('nextAfter', (v) => v as String?),
  );
  return val;
});

Map<String, dynamic> _$StaffAppointmentPageToJson(
  StaffAppointmentPage instance,
) => <String, dynamic>{
  'appointments': instance.appointments.map((e) => e.toJson()).toList(),
  'nextAfter': instance.nextAfter,
};
