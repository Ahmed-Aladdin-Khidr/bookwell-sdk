// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'video_end.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$VideoEndCWProxy {
  VideoEnd confirmEnd(bool confirmEnd);

  VideoEnd epoch(String epoch);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoEnd(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoEnd(...).copyWith(id: 12, name: "My name")
  /// ```
  VideoEnd call({bool confirmEnd, String epoch});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfVideoEnd.copyWith(...)` or call `instanceOfVideoEnd.copyWith.fieldName(value)` for a single field.
class _$VideoEndCWProxyImpl implements _$VideoEndCWProxy {
  const _$VideoEndCWProxyImpl(this._value);

  final VideoEnd _value;

  @override
  VideoEnd confirmEnd(bool confirmEnd) => call(confirmEnd: confirmEnd);

  @override
  VideoEnd epoch(String epoch) => call(epoch: epoch);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoEnd(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoEnd(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  VideoEnd call({
    Object? confirmEnd = const $CopyWithPlaceholder(),
    Object? epoch = const $CopyWithPlaceholder(),
  }) {
    return VideoEnd(
      confirmEnd:
          confirmEnd == const $CopyWithPlaceholder() || confirmEnd == null
          ? _value.confirmEnd
          // ignore: cast_nullable_to_non_nullable
          : confirmEnd as bool,
      epoch: epoch == const $CopyWithPlaceholder() || epoch == null
          ? _value.epoch
          // ignore: cast_nullable_to_non_nullable
          : epoch as String,
    );
  }
}

extension $VideoEndCopyWith on VideoEnd {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfVideoEnd.copyWith(...)` or `instanceOfVideoEnd.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$VideoEndCWProxy get copyWith => _$VideoEndCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

VideoEnd _$VideoEndFromJson(Map<String, dynamic> json) =>
    $checkedCreate('VideoEnd', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['confirmEnd', 'epoch']);
      final val = VideoEnd(
        confirmEnd: $checkedConvert('confirmEnd', (v) => v as bool),
        epoch: $checkedConvert('epoch', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$VideoEndToJson(VideoEnd instance) => <String, dynamic>{
  'confirmEnd': instance.confirmEnd,
  'epoch': instance.epoch,
};
