// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'ai_tool_arguments.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AiToolArgumentsCWProxy {
  AiToolArguments field(AiToolArgumentsFieldEnum? field);

  AiToolArguments clinicRef(String? clinicRef);

  AiToolArguments slotRef(String? slotRef);

  AiToolArguments day(String? day);

  AiToolArguments sourceRef(String? sourceRef);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiToolArguments(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiToolArguments(...).copyWith(id: 12, name: "My name")
  /// ```
  AiToolArguments call({
    AiToolArgumentsFieldEnum? field,
    String? clinicRef,
    String? slotRef,
    String? day,
    String? sourceRef,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAiToolArguments.copyWith(...)` or call `instanceOfAiToolArguments.copyWith.fieldName(value)` for a single field.
class _$AiToolArgumentsCWProxyImpl implements _$AiToolArgumentsCWProxy {
  const _$AiToolArgumentsCWProxyImpl(this._value);

  final AiToolArguments _value;

  @override
  AiToolArguments field(AiToolArgumentsFieldEnum? field) => call(field: field);

  @override
  AiToolArguments clinicRef(String? clinicRef) => call(clinicRef: clinicRef);

  @override
  AiToolArguments slotRef(String? slotRef) => call(slotRef: slotRef);

  @override
  AiToolArguments day(String? day) => call(day: day);

  @override
  AiToolArguments sourceRef(String? sourceRef) => call(sourceRef: sourceRef);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiToolArguments(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiToolArguments(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AiToolArguments call({
    Object? field = const $CopyWithPlaceholder(),
    Object? clinicRef = const $CopyWithPlaceholder(),
    Object? slotRef = const $CopyWithPlaceholder(),
    Object? day = const $CopyWithPlaceholder(),
    Object? sourceRef = const $CopyWithPlaceholder(),
  }) {
    return AiToolArguments(
      field: field == const $CopyWithPlaceholder()
          ? _value.field
          // ignore: cast_nullable_to_non_nullable
          : field as AiToolArgumentsFieldEnum?,
      clinicRef: clinicRef == const $CopyWithPlaceholder()
          ? _value.clinicRef
          // ignore: cast_nullable_to_non_nullable
          : clinicRef as String?,
      slotRef: slotRef == const $CopyWithPlaceholder()
          ? _value.slotRef
          // ignore: cast_nullable_to_non_nullable
          : slotRef as String?,
      day: day == const $CopyWithPlaceholder()
          ? _value.day
          // ignore: cast_nullable_to_non_nullable
          : day as String?,
      sourceRef: sourceRef == const $CopyWithPlaceholder()
          ? _value.sourceRef
          // ignore: cast_nullable_to_non_nullable
          : sourceRef as String?,
    );
  }
}

extension $AiToolArgumentsCopyWith on AiToolArguments {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAiToolArguments.copyWith(...)` or `instanceOfAiToolArguments.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AiToolArgumentsCWProxy get copyWith => _$AiToolArgumentsCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AiToolArguments _$AiToolArgumentsFromJson(Map<String, dynamic> json) =>
    $checkedCreate('AiToolArguments', json, ($checkedConvert) {
      final val = AiToolArguments(
        field: $checkedConvert(
          'field',
          (v) => $enumDecodeNullable(_$AiToolArgumentsFieldEnumEnumMap, v),
        ),
        clinicRef: $checkedConvert('clinicRef', (v) => v as String?),
        slotRef: $checkedConvert('slotRef', (v) => v as String?),
        day: $checkedConvert('day', (v) => v as String?),
        sourceRef: $checkedConvert('sourceRef', (v) => v as String?),
      );
      return val;
    });

Map<String, dynamic> _$AiToolArgumentsToJson(AiToolArguments instance) =>
    <String, dynamic>{
      'field': ?_$AiToolArgumentsFieldEnumEnumMap[instance.field],
      'clinicRef': ?instance.clinicRef,
      'slotRef': ?instance.slotRef,
      'day': ?instance.day,
      'sourceRef': ?instance.sourceRef,
    };

const _$AiToolArgumentsFieldEnumEnumMap = {
  AiToolArgumentsFieldEnum.clinic: 'clinic',
  AiToolArgumentsFieldEnum.service: 'service',
  AiToolArgumentsFieldEnum.time: 'time',
};
