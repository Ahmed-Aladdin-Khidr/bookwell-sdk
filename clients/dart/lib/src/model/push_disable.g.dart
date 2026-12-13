// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'push_disable.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PushDisableCWProxy {
  PushDisable requestId(String requestId);

  PushDisable expectedVersion(int expectedVersion);

  PushDisable confirmDisable(bool confirmDisable);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PushDisable(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PushDisable(...).copyWith(id: 12, name: "My name")
  /// ```
  PushDisable call({
    String requestId,
    int expectedVersion,
    bool confirmDisable,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPushDisable.copyWith(...)` or call `instanceOfPushDisable.copyWith.fieldName(value)` for a single field.
class _$PushDisableCWProxyImpl implements _$PushDisableCWProxy {
  const _$PushDisableCWProxyImpl(this._value);

  final PushDisable _value;

  @override
  PushDisable requestId(String requestId) => call(requestId: requestId);

  @override
  PushDisable expectedVersion(int expectedVersion) =>
      call(expectedVersion: expectedVersion);

  @override
  PushDisable confirmDisable(bool confirmDisable) =>
      call(confirmDisable: confirmDisable);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PushDisable(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PushDisable(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PushDisable call({
    Object? requestId = const $CopyWithPlaceholder(),
    Object? expectedVersion = const $CopyWithPlaceholder(),
    Object? confirmDisable = const $CopyWithPlaceholder(),
  }) {
    return PushDisable(
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
      expectedVersion:
          expectedVersion == const $CopyWithPlaceholder() ||
              expectedVersion == null
          ? _value.expectedVersion
          // ignore: cast_nullable_to_non_nullable
          : expectedVersion as int,
      confirmDisable:
          confirmDisable == const $CopyWithPlaceholder() ||
              confirmDisable == null
          ? _value.confirmDisable
          // ignore: cast_nullable_to_non_nullable
          : confirmDisable as bool,
    );
  }
}

extension $PushDisableCopyWith on PushDisable {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPushDisable.copyWith(...)` or `instanceOfPushDisable.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PushDisableCWProxy get copyWith => _$PushDisableCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PushDisable _$PushDisableFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PushDisable', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const ['requestId', 'expectedVersion', 'confirmDisable'],
      );
      final val = PushDisable(
        requestId: $checkedConvert('requestId', (v) => v as String),
        expectedVersion: $checkedConvert(
          'expectedVersion',
          (v) => (v as num).toInt(),
        ),
        confirmDisable: $checkedConvert('confirmDisable', (v) => v as bool),
      );
      return val;
    });

Map<String, dynamic> _$PushDisableToJson(PushDisable instance) =>
    <String, dynamic>{
      'requestId': instance.requestId,
      'expectedVersion': instance.expectedVersion,
      'confirmDisable': instance.confirmDisable,
    };
