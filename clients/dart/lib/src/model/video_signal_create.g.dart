// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'video_signal_create.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$VideoSignalCreateCWProxy {
  VideoSignalCreate clientId(String clientId);

  VideoSignalCreate epoch(String epoch);

  VideoSignalCreate kind(VideoSignalCreateKindEnum kind);

  VideoSignalCreate payload(String payload);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoSignalCreate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoSignalCreate(...).copyWith(id: 12, name: "My name")
  /// ```
  VideoSignalCreate call({
    String clientId,
    String epoch,
    VideoSignalCreateKindEnum kind,
    String payload,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfVideoSignalCreate.copyWith(...)` or call `instanceOfVideoSignalCreate.copyWith.fieldName(value)` for a single field.
class _$VideoSignalCreateCWProxyImpl implements _$VideoSignalCreateCWProxy {
  const _$VideoSignalCreateCWProxyImpl(this._value);

  final VideoSignalCreate _value;

  @override
  VideoSignalCreate clientId(String clientId) => call(clientId: clientId);

  @override
  VideoSignalCreate epoch(String epoch) => call(epoch: epoch);

  @override
  VideoSignalCreate kind(VideoSignalCreateKindEnum kind) => call(kind: kind);

  @override
  VideoSignalCreate payload(String payload) => call(payload: payload);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoSignalCreate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoSignalCreate(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  VideoSignalCreate call({
    Object? clientId = const $CopyWithPlaceholder(),
    Object? epoch = const $CopyWithPlaceholder(),
    Object? kind = const $CopyWithPlaceholder(),
    Object? payload = const $CopyWithPlaceholder(),
  }) {
    return VideoSignalCreate(
      clientId: clientId == const $CopyWithPlaceholder() || clientId == null
          ? _value.clientId
          // ignore: cast_nullable_to_non_nullable
          : clientId as String,
      epoch: epoch == const $CopyWithPlaceholder() || epoch == null
          ? _value.epoch
          // ignore: cast_nullable_to_non_nullable
          : epoch as String,
      kind: kind == const $CopyWithPlaceholder() || kind == null
          ? _value.kind
          // ignore: cast_nullable_to_non_nullable
          : kind as VideoSignalCreateKindEnum,
      payload: payload == const $CopyWithPlaceholder() || payload == null
          ? _value.payload
          // ignore: cast_nullable_to_non_nullable
          : payload as String,
    );
  }
}

extension $VideoSignalCreateCopyWith on VideoSignalCreate {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfVideoSignalCreate.copyWith(...)` or `instanceOfVideoSignalCreate.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$VideoSignalCreateCWProxy get copyWith =>
      _$VideoSignalCreateCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

VideoSignalCreate _$VideoSignalCreateFromJson(Map<String, dynamic> json) =>
    $checkedCreate('VideoSignalCreate', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const ['clientId', 'epoch', 'kind', 'payload'],
      );
      final val = VideoSignalCreate(
        clientId: $checkedConvert('clientId', (v) => v as String),
        epoch: $checkedConvert('epoch', (v) => v as String),
        kind: $checkedConvert(
          'kind',
          (v) => $enumDecode(_$VideoSignalCreateKindEnumEnumMap, v),
        ),
        payload: $checkedConvert('payload', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$VideoSignalCreateToJson(VideoSignalCreate instance) =>
    <String, dynamic>{
      'clientId': instance.clientId,
      'epoch': instance.epoch,
      'kind': _$VideoSignalCreateKindEnumEnumMap[instance.kind]!,
      'payload': instance.payload,
    };

const _$VideoSignalCreateKindEnumEnumMap = {
  VideoSignalCreateKindEnum.offer: 'offer',
  VideoSignalCreateKindEnum.answer: 'answer',
  VideoSignalCreateKindEnum.ice: 'ice',
};
