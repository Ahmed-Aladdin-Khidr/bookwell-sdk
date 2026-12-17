// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'clinic_booking_lookup.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ClinicBookingLookupCWProxy {
  ClinicBookingLookup appointments(List<StaffAppointment> appointments);

  ClinicBookingLookup officeAppointments(
    List<OfficeAppointment> officeAppointments,
  );

  ClinicBookingLookup truncated(bool truncated);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicBookingLookup(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicBookingLookup(...).copyWith(id: 12, name: "My name")
  /// ```
  ClinicBookingLookup call({
    List<StaffAppointment> appointments,
    List<OfficeAppointment> officeAppointments,
    bool truncated,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfClinicBookingLookup.copyWith(...)` or call `instanceOfClinicBookingLookup.copyWith.fieldName(value)` for a single field.
class _$ClinicBookingLookupCWProxyImpl implements _$ClinicBookingLookupCWProxy {
  const _$ClinicBookingLookupCWProxyImpl(this._value);

  final ClinicBookingLookup _value;

  @override
  ClinicBookingLookup appointments(List<StaffAppointment> appointments) =>
      call(appointments: appointments);

  @override
  ClinicBookingLookup officeAppointments(
    List<OfficeAppointment> officeAppointments,
  ) => call(officeAppointments: officeAppointments);

  @override
  ClinicBookingLookup truncated(bool truncated) => call(truncated: truncated);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicBookingLookup(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicBookingLookup(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ClinicBookingLookup call({
    Object? appointments = const $CopyWithPlaceholder(),
    Object? officeAppointments = const $CopyWithPlaceholder(),
    Object? truncated = const $CopyWithPlaceholder(),
  }) {
    return ClinicBookingLookup(
      appointments:
          appointments == const $CopyWithPlaceholder() || appointments == null
          ? _value.appointments
          // ignore: cast_nullable_to_non_nullable
          : appointments as List<StaffAppointment>,
      officeAppointments:
          officeAppointments == const $CopyWithPlaceholder() ||
              officeAppointments == null
          ? _value.officeAppointments
          // ignore: cast_nullable_to_non_nullable
          : officeAppointments as List<OfficeAppointment>,
      truncated: truncated == const $CopyWithPlaceholder() || truncated == null
          ? _value.truncated
          // ignore: cast_nullable_to_non_nullable
          : truncated as bool,
    );
  }
}

extension $ClinicBookingLookupCopyWith on ClinicBookingLookup {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfClinicBookingLookup.copyWith(...)` or `instanceOfClinicBookingLookup.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ClinicBookingLookupCWProxy get copyWith =>
      _$ClinicBookingLookupCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ClinicBookingLookup _$ClinicBookingLookupFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ClinicBookingLookup', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const ['appointments', 'officeAppointments', 'truncated'],
      );
      final val = ClinicBookingLookup(
        appointments: $checkedConvert(
          'appointments',
          (v) => (v as List<dynamic>)
              .map((e) => StaffAppointment.fromJson(e as Map<String, dynamic>))
              .toList(),
        ),
        officeAppointments: $checkedConvert(
          'officeAppointments',
          (v) => (v as List<dynamic>)
              .map((e) => OfficeAppointment.fromJson(e as Map<String, dynamic>))
              .toList(),
        ),
        truncated: $checkedConvert('truncated', (v) => v as bool),
      );
      return val;
    });

Map<String, dynamic> _$ClinicBookingLookupToJson(
  ClinicBookingLookup instance,
) => <String, dynamic>{
  'appointments': instance.appointments.map((e) => e.toJson()).toList(),
  'officeAppointments': instance.officeAppointments
      .map((e) => e.toJson())
      .toList(),
  'truncated': instance.truncated,
};
