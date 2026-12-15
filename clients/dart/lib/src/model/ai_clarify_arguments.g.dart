// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'ai_clarify_arguments.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AiClarifyArgumentsCWProxy {
  AiClarifyArguments field(AiClarifyArgumentsFieldEnum field);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiClarifyArguments(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiClarifyArguments(...).copyWith(id: 12, name: "My name")
  /// ```
  AiClarifyArguments call({AiClarifyArgumentsFieldEnum field});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAiClarifyArguments.copyWith(...)` or call `instanceOfAiClarifyArguments.copyWith.fieldName(value)` for a single field.
class _$AiClarifyArgumentsCWProxyImpl implements _$AiClarifyArgumentsCWProxy {
  const _$AiClarifyArgumentsCWProxyImpl(this._value);

  final AiClarifyArguments _value;

  @override
  AiClarifyArguments field(AiClarifyArgumentsFieldEnum field) =>
      call(field: field);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiClarifyArguments(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiClarifyArguments(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AiClarifyArguments call({Object? field = const $CopyWithPlaceholder()}) {
    return AiClarifyArguments(
      field: field == const $CopyWithPlaceholder() || field == null
          ? _value.field
          // ignore: cast_nullable_to_non_nullable
          : field as AiClarifyArgumentsFieldEnum,
    );
  }
}

extension $AiClarifyArgumentsCopyWith on AiClarifyArguments {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAiClarifyArguments.copyWith(...)` or `instanceOfAiClarifyArguments.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AiClarifyArgumentsCWProxy get copyWith =>
      _$AiClarifyArgumentsCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AiClarifyArguments _$AiClarifyArgumentsFromJson(Map<String, dynamic> json) =>
    $checkedCreate('AiClarifyArguments', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['field']);
      final val = AiClarifyArguments(
        field: $checkedConvert(
          'field',
          (v) => $enumDecode(_$AiClarifyArgumentsFieldEnumEnumMap, v),
        ),
      );
      return val;
    });

Map<String, dynamic> _$AiClarifyArgumentsToJson(AiClarifyArguments instance) =>
    <String, dynamic>{
      'field': _$AiClarifyArgumentsFieldEnumEnumMap[instance.field]!,
    };

const _$AiClarifyArgumentsFieldEnumEnumMap = {
  AiClarifyArgumentsFieldEnum.clinic: 'clinic',
  AiClarifyArgumentsFieldEnum.service: 'service',
  AiClarifyArgumentsFieldEnum.time: 'time',
};
