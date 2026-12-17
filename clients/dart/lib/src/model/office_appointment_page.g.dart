// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'office_appointment_page.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$OfficeAppointmentPageCWProxy {
  OfficeAppointmentPage appointments(List<OfficeAppointment> appointments);

  OfficeAppointmentPage nextAfter(String? nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `OfficeAppointmentPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// OfficeAppointmentPage(...).copyWith(id: 12, name: "My name")
  /// ```
  OfficeAppointmentPage call({
    List<OfficeAppointment> appointments,
    String? nextAfter,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfOfficeAppointmentPage.copyWith(...)` or call `instanceOfOfficeAppointmentPage.copyWith.fieldName(value)` for a single field.
class _$OfficeAppointmentPageCWProxyImpl
    implements _$OfficeAppointmentPageCWProxy {
  const _$OfficeAppointmentPageCWProxyImpl(this._value);

  final OfficeAppointmentPage _value;

  @override
  OfficeAppointmentPage appointments(List<OfficeAppointment> appointments) =>
      call(appointments: appointments);

  @override
  OfficeAppointmentPage nextAfter(String? nextAfter) =>
      call(nextAfter: nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `OfficeAppointmentPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// OfficeAppointmentPage(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  OfficeAppointmentPage call({
    Object? appointments = const $CopyWithPlaceholder(),
    Object? nextAfter = const $CopyWithPlaceholder(),
  }) {
    return OfficeAppointmentPage(
      appointments:
          appointments == const $CopyWithPlaceholder() || appointments == null
          ? _value.appointments
          // ignore: cast_nullable_to_non_nullable
          : appointments as List<OfficeAppointment>,
      nextAfter: nextAfter == const $CopyWithPlaceholder()
          ? _value.nextAfter
          // ignore: cast_nullable_to_non_nullable
          : nextAfter as String?,
    );
  }
}

extension $OfficeAppointmentPageCopyWith on OfficeAppointmentPage {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfOfficeAppointmentPage.copyWith(...)` or `instanceOfOfficeAppointmentPage.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$OfficeAppointmentPageCWProxy get copyWith =>
      _$OfficeAppointmentPageCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

OfficeAppointmentPage _$OfficeAppointmentPageFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('OfficeAppointmentPage', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['appointments', 'nextAfter']);
  final val = OfficeAppointmentPage(
    appointments: $checkedConvert(
      'appointments',
      (v) => (v as List<dynamic>)
          .map((e) => OfficeAppointment.fromJson(e as Map<String, dynamic>))
          .toList(),
    ),
    nextAfter: $checkedConvert('nextAfter', (v) => v as String?),
  );
  return val;
});

Map<String, dynamic> _$OfficeAppointmentPageToJson(
  OfficeAppointmentPage instance,
) => <String, dynamic>{
  'appointments': instance.appointments.map((e) => e.toJson()).toList(),
  'nextAfter': instance.nextAfter,
};
