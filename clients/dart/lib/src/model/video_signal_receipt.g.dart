// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'video_signal_receipt.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$VideoSignalReceiptCWProxy {
  VideoSignalReceipt id(int id);

  VideoSignalReceipt clientId(String clientId);

  VideoSignalReceipt epoch(String epoch);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoSignalReceipt(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoSignalReceipt(...).copyWith(id: 12, name: "My name")
  /// ```
  VideoSignalReceipt call({int id, String clientId, String epoch});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfVideoSignalReceipt.copyWith(...)` or call `instanceOfVideoSignalReceipt.copyWith.fieldName(value)` for a single field.
class _$VideoSignalReceiptCWProxyImpl implements _$VideoSignalReceiptCWProxy {
  const _$VideoSignalReceiptCWProxyImpl(this._value);

  final VideoSignalReceipt _value;

  @override
  VideoSignalReceipt id(int id) => call(id: id);

  @override
  VideoSignalReceipt clientId(String clientId) => call(clientId: clientId);

  @override
  VideoSignalReceipt epoch(String epoch) => call(epoch: epoch);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoSignalReceipt(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoSignalReceipt(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  VideoSignalReceipt call({
    Object? id = const $CopyWithPlaceholder(),
    Object? clientId = const $CopyWithPlaceholder(),
    Object? epoch = const $CopyWithPlaceholder(),
  }) {
    return VideoSignalReceipt(
      id: id == const $CopyWithPlaceholder() || id == null
          ? _value.id
          // ignore: cast_nullable_to_non_nullable
          : id as int,
      clientId: clientId == const $CopyWithPlaceholder() || clientId == null
          ? _value.clientId
          // ignore: cast_nullable_to_non_nullable
          : clientId as String,
      epoch: epoch == const $CopyWithPlaceholder() || epoch == null
          ? _value.epoch
          // ignore: cast_nullable_to_non_nullable
          : epoch as String,
    );
  }
}

extension $VideoSignalReceiptCopyWith on VideoSignalReceipt {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfVideoSignalReceipt.copyWith(...)` or `instanceOfVideoSignalReceipt.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$VideoSignalReceiptCWProxy get copyWith =>
      _$VideoSignalReceiptCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

VideoSignalReceipt _$VideoSignalReceiptFromJson(Map<String, dynamic> json) =>
    $checkedCreate('VideoSignalReceipt', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['id', 'clientId', 'epoch']);
      final val = VideoSignalReceipt(
        id: $checkedConvert('id', (v) => (v as num).toInt()),
        clientId: $checkedConvert('clientId', (v) => v as String),
        epoch: $checkedConvert('epoch', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$VideoSignalReceiptToJson(VideoSignalReceipt instance) =>
    <String, dynamic>{
      'id': instance.id,
      'clientId': instance.clientId,
      'epoch': instance.epoch,
    };
