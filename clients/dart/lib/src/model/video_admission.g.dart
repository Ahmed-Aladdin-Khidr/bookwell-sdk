// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'video_admission.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$VideoAdmissionCWProxy {
  VideoAdmission confirmAdmission(bool confirmAdmission);

  VideoAdmission requestId(String requestId);

  VideoAdmission epoch(String epoch);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoAdmission(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoAdmission(...).copyWith(id: 12, name: "My name")
  /// ```
  VideoAdmission call({bool confirmAdmission, String requestId, String epoch});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfVideoAdmission.copyWith(...)` or call `instanceOfVideoAdmission.copyWith.fieldName(value)` for a single field.
class _$VideoAdmissionCWProxyImpl implements _$VideoAdmissionCWProxy {
  const _$VideoAdmissionCWProxyImpl(this._value);

  final VideoAdmission _value;

  @override
  VideoAdmission confirmAdmission(bool confirmAdmission) =>
      call(confirmAdmission: confirmAdmission);

  @override
  VideoAdmission requestId(String requestId) => call(requestId: requestId);

  @override
  VideoAdmission epoch(String epoch) => call(epoch: epoch);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoAdmission(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoAdmission(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  VideoAdmission call({
    Object? confirmAdmission = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
    Object? epoch = const $CopyWithPlaceholder(),
  }) {
    return VideoAdmission(
      confirmAdmission:
          confirmAdmission == const $CopyWithPlaceholder() ||
              confirmAdmission == null
          ? _value.confirmAdmission
          // ignore: cast_nullable_to_non_nullable
          : confirmAdmission as bool,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
      epoch: epoch == const $CopyWithPlaceholder() || epoch == null
          ? _value.epoch
          // ignore: cast_nullable_to_non_nullable
          : epoch as String,
    );
  }
}

extension $VideoAdmissionCopyWith on VideoAdmission {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfVideoAdmission.copyWith(...)` or `instanceOfVideoAdmission.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$VideoAdmissionCWProxy get copyWith => _$VideoAdmissionCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

VideoAdmission _$VideoAdmissionFromJson(Map<String, dynamic> json) =>
    $checkedCreate('VideoAdmission', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const ['confirmAdmission', 'requestId', 'epoch'],
      );
      final val = VideoAdmission(
        confirmAdmission: $checkedConvert('confirmAdmission', (v) => v as bool),
        requestId: $checkedConvert('requestId', (v) => v as String),
        epoch: $checkedConvert('epoch', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$VideoAdmissionToJson(VideoAdmission instance) =>
    <String, dynamic>{
      'confirmAdmission': instance.confirmAdmission,
      'requestId': instance.requestId,
      'epoch': instance.epoch,
    };
