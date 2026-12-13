// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'video_ice_server.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$VideoIceServerCWProxy {
  VideoIceServer urls(List<String> urls);

  VideoIceServer username(String? username);

  VideoIceServer credential(String? credential);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoIceServer(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoIceServer(...).copyWith(id: 12, name: "My name")
  /// ```
  VideoIceServer call({
    List<String> urls,
    String? username,
    String? credential,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfVideoIceServer.copyWith(...)` or call `instanceOfVideoIceServer.copyWith.fieldName(value)` for a single field.
class _$VideoIceServerCWProxyImpl implements _$VideoIceServerCWProxy {
  const _$VideoIceServerCWProxyImpl(this._value);

  final VideoIceServer _value;

  @override
  VideoIceServer urls(List<String> urls) => call(urls: urls);

  @override
  VideoIceServer username(String? username) => call(username: username);

  @override
  VideoIceServer credential(String? credential) => call(credential: credential);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoIceServer(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoIceServer(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  VideoIceServer call({
    Object? urls = const $CopyWithPlaceholder(),
    Object? username = const $CopyWithPlaceholder(),
    Object? credential = const $CopyWithPlaceholder(),
  }) {
    return VideoIceServer(
      urls: urls == const $CopyWithPlaceholder() || urls == null
          ? _value.urls
          // ignore: cast_nullable_to_non_nullable
          : urls as List<String>,
      username: username == const $CopyWithPlaceholder()
          ? _value.username
          // ignore: cast_nullable_to_non_nullable
          : username as String?,
      credential: credential == const $CopyWithPlaceholder()
          ? _value.credential
          // ignore: cast_nullable_to_non_nullable
          : credential as String?,
    );
  }
}

extension $VideoIceServerCopyWith on VideoIceServer {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfVideoIceServer.copyWith(...)` or `instanceOfVideoIceServer.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$VideoIceServerCWProxy get copyWith => _$VideoIceServerCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

VideoIceServer _$VideoIceServerFromJson(Map<String, dynamic> json) =>
    $checkedCreate('VideoIceServer', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['urls', 'username', 'credential']);
      final val = VideoIceServer(
        urls: $checkedConvert(
          'urls',
          (v) => (v as List<dynamic>).map((e) => e as String).toList(),
        ),
        username: $checkedConvert('username', (v) => v as String?),
        credential: $checkedConvert('credential', (v) => v as String?),
      );
      return val;
    });

Map<String, dynamic> _$VideoIceServerToJson(VideoIceServer instance) =>
    <String, dynamic>{
      'urls': instance.urls,
      'username': instance.username,
      'credential': instance.credential,
    };
