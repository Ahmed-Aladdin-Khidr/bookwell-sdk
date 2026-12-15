// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'ai_read_schedule_arguments.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AiReadScheduleArgumentsCWProxy {
  AiReadScheduleArguments clinicRef(String clinicRef);

  AiReadScheduleArguments day(String day);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiReadScheduleArguments(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiReadScheduleArguments(...).copyWith(id: 12, name: "My name")
  /// ```
  AiReadScheduleArguments call({String clinicRef, String day});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAiReadScheduleArguments.copyWith(...)` or call `instanceOfAiReadScheduleArguments.copyWith.fieldName(value)` for a single field.
class _$AiReadScheduleArgumentsCWProxyImpl
    implements _$AiReadScheduleArgumentsCWProxy {
  const _$AiReadScheduleArgumentsCWProxyImpl(this._value);

  final AiReadScheduleArguments _value;

  @override
  AiReadScheduleArguments clinicRef(String clinicRef) =>
      call(clinicRef: clinicRef);

  @override
  AiReadScheduleArguments day(String day) => call(day: day);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiReadScheduleArguments(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiReadScheduleArguments(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AiReadScheduleArguments call({
    Object? clinicRef = const $CopyWithPlaceholder(),
    Object? day = const $CopyWithPlaceholder(),
  }) {
    return AiReadScheduleArguments(
      clinicRef: clinicRef == const $CopyWithPlaceholder() || clinicRef == null
          ? _value.clinicRef
          // ignore: cast_nullable_to_non_nullable
          : clinicRef as String,
      day: day == const $CopyWithPlaceholder() || day == null
          ? _value.day
          // ignore: cast_nullable_to_non_nullable
          : day as String,
    );
  }
}

extension $AiReadScheduleArgumentsCopyWith on AiReadScheduleArguments {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAiReadScheduleArguments.copyWith(...)` or `instanceOfAiReadScheduleArguments.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AiReadScheduleArgumentsCWProxy get copyWith =>
      _$AiReadScheduleArgumentsCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AiReadScheduleArguments _$AiReadScheduleArgumentsFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('AiReadScheduleArguments', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['clinicRef', 'day']);
  final val = AiReadScheduleArguments(
    clinicRef: $checkedConvert('clinicRef', (v) => v as String),
    day: $checkedConvert('day', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$AiReadScheduleArgumentsToJson(
  AiReadScheduleArguments instance,
) => <String, dynamic>{'clinicRef': instance.clinicRef, 'day': instance.day};
