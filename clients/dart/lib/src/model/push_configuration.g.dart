// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'push_configuration.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PushConfigurationCWProxy {
  PushConfiguration webAvailable(bool webAvailable);

  PushConfiguration androidAvailable(bool androidAvailable);

  PushConfiguration vapidPublicKey(String? vapidPublicKey);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PushConfiguration(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PushConfiguration(...).copyWith(id: 12, name: "My name")
  /// ```
  PushConfiguration call({
    bool webAvailable,
    bool androidAvailable,
    String? vapidPublicKey,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPushConfiguration.copyWith(...)` or call `instanceOfPushConfiguration.copyWith.fieldName(value)` for a single field.
class _$PushConfigurationCWProxyImpl implements _$PushConfigurationCWProxy {
  const _$PushConfigurationCWProxyImpl(this._value);

  final PushConfiguration _value;

  @override
  PushConfiguration webAvailable(bool webAvailable) =>
      call(webAvailable: webAvailable);

  @override
  PushConfiguration androidAvailable(bool androidAvailable) =>
      call(androidAvailable: androidAvailable);

  @override
  PushConfiguration vapidPublicKey(String? vapidPublicKey) =>
      call(vapidPublicKey: vapidPublicKey);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PushConfiguration(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PushConfiguration(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PushConfiguration call({
    Object? webAvailable = const $CopyWithPlaceholder(),
    Object? androidAvailable = const $CopyWithPlaceholder(),
    Object? vapidPublicKey = const $CopyWithPlaceholder(),
  }) {
    return PushConfiguration(
      webAvailable:
          webAvailable == const $CopyWithPlaceholder() || webAvailable == null
          ? _value.webAvailable
          // ignore: cast_nullable_to_non_nullable
          : webAvailable as bool,
      androidAvailable:
          androidAvailable == const $CopyWithPlaceholder() ||
              androidAvailable == null
          ? _value.androidAvailable
          // ignore: cast_nullable_to_non_nullable
          : androidAvailable as bool,
      vapidPublicKey: vapidPublicKey == const $CopyWithPlaceholder()
          ? _value.vapidPublicKey
          // ignore: cast_nullable_to_non_nullable
          : vapidPublicKey as String?,
    );
  }
}

extension $PushConfigurationCopyWith on PushConfiguration {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPushConfiguration.copyWith(...)` or `instanceOfPushConfiguration.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PushConfigurationCWProxy get copyWith =>
      _$PushConfigurationCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PushConfiguration _$PushConfigurationFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PushConfiguration', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'webAvailable',
          'androidAvailable',
          'vapidPublicKey',
        ],
      );
      final val = PushConfiguration(
        webAvailable: $checkedConvert('webAvailable', (v) => v as bool),
        androidAvailable: $checkedConvert('androidAvailable', (v) => v as bool),
        vapidPublicKey: $checkedConvert('vapidPublicKey', (v) => v as String?),
      );
      return val;
    });

Map<String, dynamic> _$PushConfigurationToJson(PushConfiguration instance) =>
    <String, dynamic>{
      'webAvailable': instance.webAvailable,
      'androidAvailable': instance.androidAvailable,
      'vapidPublicKey': instance.vapidPublicKey,
    };
