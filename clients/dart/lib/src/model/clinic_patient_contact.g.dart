// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'clinic_patient_contact.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ClinicPatientContactCWProxy {
  ClinicPatientContact name(String name);

  ClinicPatientContact phone(String phone);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicPatientContact(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicPatientContact(...).copyWith(id: 12, name: "My name")
  /// ```
  ClinicPatientContact call({String name, String phone});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfClinicPatientContact.copyWith(...)` or call `instanceOfClinicPatientContact.copyWith.fieldName(value)` for a single field.
class _$ClinicPatientContactCWProxyImpl
    implements _$ClinicPatientContactCWProxy {
  const _$ClinicPatientContactCWProxyImpl(this._value);

  final ClinicPatientContact _value;

  @override
  ClinicPatientContact name(String name) => call(name: name);

  @override
  ClinicPatientContact phone(String phone) => call(phone: phone);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicPatientContact(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicPatientContact(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ClinicPatientContact call({
    Object? name = const $CopyWithPlaceholder(),
    Object? phone = const $CopyWithPlaceholder(),
  }) {
    return ClinicPatientContact(
      name: name == const $CopyWithPlaceholder() || name == null
          ? _value.name
          // ignore: cast_nullable_to_non_nullable
          : name as String,
      phone: phone == const $CopyWithPlaceholder() || phone == null
          ? _value.phone
          // ignore: cast_nullable_to_non_nullable
          : phone as String,
    );
  }
}

extension $ClinicPatientContactCopyWith on ClinicPatientContact {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfClinicPatientContact.copyWith(...)` or `instanceOfClinicPatientContact.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ClinicPatientContactCWProxy get copyWith =>
      _$ClinicPatientContactCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ClinicPatientContact _$ClinicPatientContactFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('ClinicPatientContact', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['name', 'phone']);
  final val = ClinicPatientContact(
    name: $checkedConvert('name', (v) => v as String),
    phone: $checkedConvert('phone', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$ClinicPatientContactToJson(
  ClinicPatientContact instance,
) => <String, dynamic>{'name': instance.name, 'phone': instance.phone};
