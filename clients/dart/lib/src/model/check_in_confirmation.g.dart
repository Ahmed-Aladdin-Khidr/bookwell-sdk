// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'check_in_confirmation.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$CheckInConfirmationCWProxy {
  CheckInConfirmation confirmPresent(bool confirmPresent);

  CheckInConfirmation patientPhone(String patientPhone);

  CheckInConfirmation patientName(String? patientName);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `CheckInConfirmation(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// CheckInConfirmation(...).copyWith(id: 12, name: "My name")
  /// ```
  CheckInConfirmation call({
    bool confirmPresent,
    String patientPhone,
    String? patientName,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfCheckInConfirmation.copyWith(...)` or call `instanceOfCheckInConfirmation.copyWith.fieldName(value)` for a single field.
class _$CheckInConfirmationCWProxyImpl implements _$CheckInConfirmationCWProxy {
  const _$CheckInConfirmationCWProxyImpl(this._value);

  final CheckInConfirmation _value;

  @override
  CheckInConfirmation confirmPresent(bool confirmPresent) =>
      call(confirmPresent: confirmPresent);

  @override
  CheckInConfirmation patientPhone(String patientPhone) =>
      call(patientPhone: patientPhone);

  @override
  CheckInConfirmation patientName(String? patientName) =>
      call(patientName: patientName);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `CheckInConfirmation(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// CheckInConfirmation(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  CheckInConfirmation call({
    Object? confirmPresent = const $CopyWithPlaceholder(),
    Object? patientPhone = const $CopyWithPlaceholder(),
    Object? patientName = const $CopyWithPlaceholder(),
  }) {
    return CheckInConfirmation(
      confirmPresent:
          confirmPresent == const $CopyWithPlaceholder() ||
              confirmPresent == null
          ? _value.confirmPresent
          // ignore: cast_nullable_to_non_nullable
          : confirmPresent as bool,
      patientPhone:
          patientPhone == const $CopyWithPlaceholder() || patientPhone == null
          ? _value.patientPhone
          // ignore: cast_nullable_to_non_nullable
          : patientPhone as String,
      patientName: patientName == const $CopyWithPlaceholder()
          ? _value.patientName
          // ignore: cast_nullable_to_non_nullable
          : patientName as String?,
    );
  }
}

extension $CheckInConfirmationCopyWith on CheckInConfirmation {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfCheckInConfirmation.copyWith(...)` or `instanceOfCheckInConfirmation.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$CheckInConfirmationCWProxy get copyWith =>
      _$CheckInConfirmationCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

CheckInConfirmation _$CheckInConfirmationFromJson(Map<String, dynamic> json) =>
    $checkedCreate('CheckInConfirmation', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['confirmPresent', 'patientPhone']);
      final val = CheckInConfirmation(
        confirmPresent: $checkedConvert('confirmPresent', (v) => v as bool),
        patientPhone: $checkedConvert('patientPhone', (v) => v as String),
        patientName: $checkedConvert('patientName', (v) => v as String?),
      );
      return val;
    });

Map<String, dynamic> _$CheckInConfirmationToJson(
  CheckInConfirmation instance,
) => <String, dynamic>{
  'confirmPresent': instance.confirmPresent,
  'patientPhone': instance.patientPhone,
  'patientName': ?instance.patientName,
};
