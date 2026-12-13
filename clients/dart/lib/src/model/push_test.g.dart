// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'push_test.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PushTestCWProxy {
  PushTest requestId(String requestId);

  PushTest confirmTest(bool confirmTest);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PushTest(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PushTest(...).copyWith(id: 12, name: "My name")
  /// ```
  PushTest call({String requestId, bool confirmTest});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPushTest.copyWith(...)` or call `instanceOfPushTest.copyWith.fieldName(value)` for a single field.
class _$PushTestCWProxyImpl implements _$PushTestCWProxy {
  const _$PushTestCWProxyImpl(this._value);

  final PushTest _value;

  @override
  PushTest requestId(String requestId) => call(requestId: requestId);

  @override
  PushTest confirmTest(bool confirmTest) => call(confirmTest: confirmTest);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PushTest(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PushTest(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PushTest call({
    Object? requestId = const $CopyWithPlaceholder(),
    Object? confirmTest = const $CopyWithPlaceholder(),
  }) {
    return PushTest(
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
      confirmTest:
          confirmTest == const $CopyWithPlaceholder() || confirmTest == null
          ? _value.confirmTest
          // ignore: cast_nullable_to_non_nullable
          : confirmTest as bool,
    );
  }
}

extension $PushTestCopyWith on PushTest {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPushTest.copyWith(...)` or `instanceOfPushTest.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PushTestCWProxy get copyWith => _$PushTestCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PushTest _$PushTestFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PushTest', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['requestId', 'confirmTest']);
      final val = PushTest(
        requestId: $checkedConvert('requestId', (v) => v as String),
        confirmTest: $checkedConvert('confirmTest', (v) => v as bool),
      );
      return val;
    });

Map<String, dynamic> _$PushTestToJson(PushTest instance) => <String, dynamic>{
  'requestId': instance.requestId,
  'confirmTest': instance.confirmTest,
};
