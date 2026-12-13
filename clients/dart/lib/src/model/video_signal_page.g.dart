// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'video_signal_page.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$VideoSignalPageCWProxy {
  VideoSignalPage signals(List<VideoSignal> signals);

  VideoSignalPage nextAfter(int nextAfter);

  VideoSignalPage generatedAt(int generatedAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoSignalPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoSignalPage(...).copyWith(id: 12, name: "My name")
  /// ```
  VideoSignalPage call({
    List<VideoSignal> signals,
    int nextAfter,
    int generatedAt,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfVideoSignalPage.copyWith(...)` or call `instanceOfVideoSignalPage.copyWith.fieldName(value)` for a single field.
class _$VideoSignalPageCWProxyImpl implements _$VideoSignalPageCWProxy {
  const _$VideoSignalPageCWProxyImpl(this._value);

  final VideoSignalPage _value;

  @override
  VideoSignalPage signals(List<VideoSignal> signals) => call(signals: signals);

  @override
  VideoSignalPage nextAfter(int nextAfter) => call(nextAfter: nextAfter);

  @override
  VideoSignalPage generatedAt(int generatedAt) =>
      call(generatedAt: generatedAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoSignalPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoSignalPage(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  VideoSignalPage call({
    Object? signals = const $CopyWithPlaceholder(),
    Object? nextAfter = const $CopyWithPlaceholder(),
    Object? generatedAt = const $CopyWithPlaceholder(),
  }) {
    return VideoSignalPage(
      signals: signals == const $CopyWithPlaceholder() || signals == null
          ? _value.signals
          // ignore: cast_nullable_to_non_nullable
          : signals as List<VideoSignal>,
      nextAfter: nextAfter == const $CopyWithPlaceholder() || nextAfter == null
          ? _value.nextAfter
          // ignore: cast_nullable_to_non_nullable
          : nextAfter as int,
      generatedAt:
          generatedAt == const $CopyWithPlaceholder() || generatedAt == null
          ? _value.generatedAt
          // ignore: cast_nullable_to_non_nullable
          : generatedAt as int,
    );
  }
}

extension $VideoSignalPageCopyWith on VideoSignalPage {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfVideoSignalPage.copyWith(...)` or `instanceOfVideoSignalPage.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$VideoSignalPageCWProxy get copyWith => _$VideoSignalPageCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

VideoSignalPage _$VideoSignalPageFromJson(Map<String, dynamic> json) =>
    $checkedCreate('VideoSignalPage', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const ['signals', 'nextAfter', 'generatedAt'],
      );
      final val = VideoSignalPage(
        signals: $checkedConvert(
          'signals',
          (v) => (v as List<dynamic>)
              .map((e) => VideoSignal.fromJson(e as Map<String, dynamic>))
              .toList(),
        ),
        nextAfter: $checkedConvert('nextAfter', (v) => (v as num).toInt()),
        generatedAt: $checkedConvert('generatedAt', (v) => (v as num).toInt()),
      );
      return val;
    });

Map<String, dynamic> _$VideoSignalPageToJson(VideoSignalPage instance) =>
    <String, dynamic>{
      'signals': instance.signals.map((e) => e.toJson()).toList(),
      'nextAfter': instance.nextAfter,
      'generatedAt': instance.generatedAt,
    };
