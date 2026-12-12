// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'appointment_practitioner.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AppointmentPractitionerCWProxy {
  AppointmentPractitioner publicName(String publicName);

  AppointmentPractitioner publicNameAr(String publicNameAr);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AppointmentPractitioner(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AppointmentPractitioner(...).copyWith(id: 12, name: "My name")
  /// ```
  AppointmentPractitioner call({String publicName, String publicNameAr});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAppointmentPractitioner.copyWith(...)` or call `instanceOfAppointmentPractitioner.copyWith.fieldName(value)` for a single field.
class _$AppointmentPractitionerCWProxyImpl
    implements _$AppointmentPractitionerCWProxy {
  const _$AppointmentPractitionerCWProxyImpl(this._value);

  final AppointmentPractitioner _value;

  @override
  AppointmentPractitioner publicName(String publicName) =>
      call(publicName: publicName);

  @override
  AppointmentPractitioner publicNameAr(String publicNameAr) =>
      call(publicNameAr: publicNameAr);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AppointmentPractitioner(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AppointmentPractitioner(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AppointmentPractitioner call({
    Object? publicName = const $CopyWithPlaceholder(),
    Object? publicNameAr = const $CopyWithPlaceholder(),
  }) {
    return AppointmentPractitioner(
      publicName:
          publicName == const $CopyWithPlaceholder() || publicName == null
          ? _value.publicName
          // ignore: cast_nullable_to_non_nullable
          : publicName as String,
      publicNameAr:
          publicNameAr == const $CopyWithPlaceholder() || publicNameAr == null
          ? _value.publicNameAr
          // ignore: cast_nullable_to_non_nullable
          : publicNameAr as String,
    );
  }
}

extension $AppointmentPractitionerCopyWith on AppointmentPractitioner {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAppointmentPractitioner.copyWith(...)` or `instanceOfAppointmentPractitioner.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AppointmentPractitionerCWProxy get copyWith =>
      _$AppointmentPractitionerCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AppointmentPractitioner _$AppointmentPractitionerFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('AppointmentPractitioner', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['publicName', 'publicNameAr']);
  final val = AppointmentPractitioner(
    publicName: $checkedConvert('publicName', (v) => v as String),
    publicNameAr: $checkedConvert('publicNameAr', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$AppointmentPractitionerToJson(
  AppointmentPractitioner instance,
) => <String, dynamic>{
  'publicName': instance.publicName,
  'publicNameAr': instance.publicNameAr,
};
