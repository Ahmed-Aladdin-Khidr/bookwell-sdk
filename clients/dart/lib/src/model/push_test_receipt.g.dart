// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'push_test_receipt.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PushTestReceiptCWProxy {
  PushTestReceipt queued(bool queued);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PushTestReceipt(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PushTestReceipt(...).copyWith(id: 12, name: "My name")
  /// ```
  PushTestReceipt call({bool queued});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPushTestReceipt.copyWith(...)` or call `instanceOfPushTestReceipt.copyWith.fieldName(value)` for a single field.
class _$PushTestReceiptCWProxyImpl implements _$PushTestReceiptCWProxy {
  const _$PushTestReceiptCWProxyImpl(this._value);

  final PushTestReceipt _value;

  @override
  PushTestReceipt queued(bool queued) => call(queued: queued);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PushTestReceipt(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PushTestReceipt(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PushTestReceipt call({Object? queued = const $CopyWithPlaceholder()}) {
    return PushTestReceipt(
      queued: queued == const $CopyWithPlaceholder() || queued == null
          ? _value.queued
          // ignore: cast_nullable_to_non_nullable
          : queued as bool,
    );
  }
}

extension $PushTestReceiptCopyWith on PushTestReceipt {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPushTestReceipt.copyWith(...)` or `instanceOfPushTestReceipt.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PushTestReceiptCWProxy get copyWith => _$PushTestReceiptCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PushTestReceipt _$PushTestReceiptFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PushTestReceipt', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['queued']);
      final val = PushTestReceipt(
        queued: $checkedConvert('queued', (v) => v as bool),
      );
      return val;
    });

Map<String, dynamic> _$PushTestReceiptToJson(PushTestReceipt instance) =>
    <String, dynamic>{'queued': instance.queued};
