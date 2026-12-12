// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'check_in_confirmation.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$CheckInConfirmationCWProxy {
  CheckInConfirmation confirmPresent(bool confirmPresent);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `CheckInConfirmation(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// CheckInConfirmation(...).copyWith(id: 12, name: "My name")
  /// ```
  CheckInConfirmation call({bool confirmPresent});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfCheckInConfirmation.copyWith(...)` or call `instanceOfCheckInConfirmation.copyWith.fieldName(value)` for a single field.
class _$CheckInConfirmationCWProxyImpl implements _$CheckInConfirmationCWProxy {
  const _$CheckInConfirmationCWProxyImpl(this._value);

  final CheckInConfirmation _value;

  @override
  CheckInConfirmation confirmPresent(bool confirmPresent) =>
      call(confirmPresent: confirmPresent);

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
  }) {
    return CheckInConfirmation(
      confirmPresent:
          confirmPresent == const $CopyWithPlaceholder() ||
              confirmPresent == null
          ? _value.confirmPresent
          // ignore: cast_nullable_to_non_nullable
          : confirmPresent as bool,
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
      $checkKeys(json, requiredKeys: const ['confirmPresent']);
      final val = CheckInConfirmation(
        confirmPresent: $checkedConvert('confirmPresent', (v) => v as bool),
      );
      return val;
    });

Map<String, dynamic> _$CheckInConfirmationToJson(
  CheckInConfirmation instance,
) => <String, dynamic>{'confirmPresent': instance.confirmPresent};
