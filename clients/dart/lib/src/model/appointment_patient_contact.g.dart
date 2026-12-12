// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'appointment_patient_contact.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AppointmentPatientContactCWProxy {
  AppointmentPatientContact name(String name);

  AppointmentPatientContact email(String email);

  AppointmentPatientContact phone(String phone);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AppointmentPatientContact(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AppointmentPatientContact(...).copyWith(id: 12, name: "My name")
  /// ```
  AppointmentPatientContact call({String name, String email, String phone});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAppointmentPatientContact.copyWith(...)` or call `instanceOfAppointmentPatientContact.copyWith.fieldName(value)` for a single field.
class _$AppointmentPatientContactCWProxyImpl
    implements _$AppointmentPatientContactCWProxy {
  const _$AppointmentPatientContactCWProxyImpl(this._value);

  final AppointmentPatientContact _value;

  @override
  AppointmentPatientContact name(String name) => call(name: name);

  @override
  AppointmentPatientContact email(String email) => call(email: email);

  @override
  AppointmentPatientContact phone(String phone) => call(phone: phone);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AppointmentPatientContact(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AppointmentPatientContact(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AppointmentPatientContact call({
    Object? name = const $CopyWithPlaceholder(),
    Object? email = const $CopyWithPlaceholder(),
    Object? phone = const $CopyWithPlaceholder(),
  }) {
    return AppointmentPatientContact(
      name: name == const $CopyWithPlaceholder() || name == null
          ? _value.name
          // ignore: cast_nullable_to_non_nullable
          : name as String,
      email: email == const $CopyWithPlaceholder() || email == null
          ? _value.email
          // ignore: cast_nullable_to_non_nullable
          : email as String,
      phone: phone == const $CopyWithPlaceholder() || phone == null
          ? _value.phone
          // ignore: cast_nullable_to_non_nullable
          : phone as String,
    );
  }
}

extension $AppointmentPatientContactCopyWith on AppointmentPatientContact {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAppointmentPatientContact.copyWith(...)` or `instanceOfAppointmentPatientContact.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AppointmentPatientContactCWProxy get copyWith =>
      _$AppointmentPatientContactCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AppointmentPatientContact _$AppointmentPatientContactFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('AppointmentPatientContact', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['name', 'email', 'phone']);
  final val = AppointmentPatientContact(
    name: $checkedConvert('name', (v) => v as String),
    email: $checkedConvert('email', (v) => v as String),
    phone: $checkedConvert('phone', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$AppointmentPatientContactToJson(
  AppointmentPatientContact instance,
) => <String, dynamic>{
  'name': instance.name,
  'email': instance.email,
  'phone': instance.phone,
};
