// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'ai_find_slots_arguments.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AiFindSlotsArgumentsCWProxy {
  AiFindSlotsArguments clinicRef(String clinicRef);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiFindSlotsArguments(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiFindSlotsArguments(...).copyWith(id: 12, name: "My name")
  /// ```
  AiFindSlotsArguments call({String clinicRef});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAiFindSlotsArguments.copyWith(...)` or call `instanceOfAiFindSlotsArguments.copyWith.fieldName(value)` for a single field.
class _$AiFindSlotsArgumentsCWProxyImpl
    implements _$AiFindSlotsArgumentsCWProxy {
  const _$AiFindSlotsArgumentsCWProxyImpl(this._value);

  final AiFindSlotsArguments _value;

  @override
  AiFindSlotsArguments clinicRef(String clinicRef) =>
      call(clinicRef: clinicRef);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiFindSlotsArguments(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiFindSlotsArguments(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AiFindSlotsArguments call({
    Object? clinicRef = const $CopyWithPlaceholder(),
  }) {
    return AiFindSlotsArguments(
      clinicRef: clinicRef == const $CopyWithPlaceholder() || clinicRef == null
          ? _value.clinicRef
          // ignore: cast_nullable_to_non_nullable
          : clinicRef as String,
    );
  }
}

extension $AiFindSlotsArgumentsCopyWith on AiFindSlotsArguments {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAiFindSlotsArguments.copyWith(...)` or `instanceOfAiFindSlotsArguments.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AiFindSlotsArgumentsCWProxy get copyWith =>
      _$AiFindSlotsArgumentsCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AiFindSlotsArguments _$AiFindSlotsArgumentsFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('AiFindSlotsArguments', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['clinicRef']);
  final val = AiFindSlotsArguments(
    clinicRef: $checkedConvert('clinicRef', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$AiFindSlotsArgumentsToJson(
  AiFindSlotsArguments instance,
) => <String, dynamic>{'clinicRef': instance.clinicRef};
