// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'action_result.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ActionResultCWProxy {
  ActionResult done(bool done);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ActionResult(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ActionResult(...).copyWith(id: 12, name: "My name")
  /// ```
  ActionResult call({bool done});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfActionResult.copyWith(...)` or call `instanceOfActionResult.copyWith.fieldName(value)` for a single field.
class _$ActionResultCWProxyImpl implements _$ActionResultCWProxy {
  const _$ActionResultCWProxyImpl(this._value);

  final ActionResult _value;

  @override
  ActionResult done(bool done) => call(done: done);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ActionResult(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ActionResult(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ActionResult call({Object? done = const $CopyWithPlaceholder()}) {
    return ActionResult(
      done: done == const $CopyWithPlaceholder() || done == null
          ? _value.done
          // ignore: cast_nullable_to_non_nullable
          : done as bool,
    );
  }
}

extension $ActionResultCopyWith on ActionResult {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfActionResult.copyWith(...)` or `instanceOfActionResult.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ActionResultCWProxy get copyWith => _$ActionResultCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ActionResult _$ActionResultFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ActionResult', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['done']);
      final val = ActionResult(done: $checkedConvert('done', (v) => v as bool));
      return val;
    });

Map<String, dynamic> _$ActionResultToJson(ActionResult instance) =>
    <String, dynamic>{'done': instance.done};
