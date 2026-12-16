// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'ai_answer_product_arguments.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AiAnswerProductArgumentsCWProxy {
  AiAnswerProductArguments sourceRef(String sourceRef);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiAnswerProductArguments(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiAnswerProductArguments(...).copyWith(id: 12, name: "My name")
  /// ```
  AiAnswerProductArguments call({String sourceRef});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAiAnswerProductArguments.copyWith(...)` or call `instanceOfAiAnswerProductArguments.copyWith.fieldName(value)` for a single field.
class _$AiAnswerProductArgumentsCWProxyImpl
    implements _$AiAnswerProductArgumentsCWProxy {
  const _$AiAnswerProductArgumentsCWProxyImpl(this._value);

  final AiAnswerProductArguments _value;

  @override
  AiAnswerProductArguments sourceRef(String sourceRef) =>
      call(sourceRef: sourceRef);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiAnswerProductArguments(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiAnswerProductArguments(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AiAnswerProductArguments call({
    Object? sourceRef = const $CopyWithPlaceholder(),
  }) {
    return AiAnswerProductArguments(
      sourceRef: sourceRef == const $CopyWithPlaceholder() || sourceRef == null
          ? _value.sourceRef
          // ignore: cast_nullable_to_non_nullable
          : sourceRef as String,
    );
  }
}

extension $AiAnswerProductArgumentsCopyWith on AiAnswerProductArguments {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAiAnswerProductArguments.copyWith(...)` or `instanceOfAiAnswerProductArguments.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AiAnswerProductArgumentsCWProxy get copyWith =>
      _$AiAnswerProductArgumentsCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AiAnswerProductArguments _$AiAnswerProductArgumentsFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('AiAnswerProductArguments', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['sourceRef']);
  final val = AiAnswerProductArguments(
    sourceRef: $checkedConvert('sourceRef', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$AiAnswerProductArgumentsToJson(
  AiAnswerProductArguments instance,
) => <String, dynamic>{'sourceRef': instance.sourceRef};
