// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'video_signal.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$VideoSignalCWProxy {
  VideoSignal id(int id);

  VideoSignal clientId(String clientId);

  VideoSignal epoch(String epoch);

  VideoSignal kind(VideoSignalKindEnum kind);

  VideoSignal payload(String payload);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoSignal(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoSignal(...).copyWith(id: 12, name: "My name")
  /// ```
  VideoSignal call({
    int id,
    String clientId,
    String epoch,
    VideoSignalKindEnum kind,
    String payload,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfVideoSignal.copyWith(...)` or call `instanceOfVideoSignal.copyWith.fieldName(value)` for a single field.
class _$VideoSignalCWProxyImpl implements _$VideoSignalCWProxy {
  const _$VideoSignalCWProxyImpl(this._value);

  final VideoSignal _value;

  @override
  VideoSignal id(int id) => call(id: id);

  @override
  VideoSignal clientId(String clientId) => call(clientId: clientId);

  @override
  VideoSignal epoch(String epoch) => call(epoch: epoch);

  @override
  VideoSignal kind(VideoSignalKindEnum kind) => call(kind: kind);

  @override
  VideoSignal payload(String payload) => call(payload: payload);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoSignal(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoSignal(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  VideoSignal call({
    Object? id = const $CopyWithPlaceholder(),
    Object? clientId = const $CopyWithPlaceholder(),
    Object? epoch = const $CopyWithPlaceholder(),
    Object? kind = const $CopyWithPlaceholder(),
    Object? payload = const $CopyWithPlaceholder(),
  }) {
    return VideoSignal(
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
      kind: kind == const $CopyWithPlaceholder() || kind == null
          ? _value.kind
          // ignore: cast_nullable_to_non_nullable
          : kind as VideoSignalKindEnum,
      payload: payload == const $CopyWithPlaceholder() || payload == null
          ? _value.payload
          // ignore: cast_nullable_to_non_nullable
          : payload as String,
    );
  }
}

extension $VideoSignalCopyWith on VideoSignal {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfVideoSignal.copyWith(...)` or `instanceOfVideoSignal.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$VideoSignalCWProxy get copyWith => _$VideoSignalCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

VideoSignal _$VideoSignalFromJson(Map<String, dynamic> json) =>
    $checkedCreate('VideoSignal', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const ['id', 'clientId', 'epoch', 'kind', 'payload'],
      );
      final val = VideoSignal(
        id: $checkedConvert('id', (v) => (v as num).toInt()),
        clientId: $checkedConvert('clientId', (v) => v as String),
        epoch: $checkedConvert('epoch', (v) => v as String),
        kind: $checkedConvert(
          'kind',
          (v) => $enumDecode(_$VideoSignalKindEnumEnumMap, v),
        ),
        payload: $checkedConvert('payload', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$VideoSignalToJson(VideoSignal instance) =>
    <String, dynamic>{
      'id': instance.id,
      'clientId': instance.clientId,
      'epoch': instance.epoch,
      'kind': _$VideoSignalKindEnumEnumMap[instance.kind]!,
      'payload': instance.payload,
    };

const _$VideoSignalKindEnumEnumMap = {
  VideoSignalKindEnum.offer: 'offer',
  VideoSignalKindEnum.answer: 'answer',
  VideoSignalKindEnum.ice: 'ice',
};
