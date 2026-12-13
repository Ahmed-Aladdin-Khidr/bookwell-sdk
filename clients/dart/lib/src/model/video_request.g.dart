// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'video_request.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$VideoRequestCWProxy {
  VideoRequest confirmRequest(bool confirmRequest);

  VideoRequest requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoRequest(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoRequest(...).copyWith(id: 12, name: "My name")
  /// ```
  VideoRequest call({bool confirmRequest, String requestId});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfVideoRequest.copyWith(...)` or call `instanceOfVideoRequest.copyWith.fieldName(value)` for a single field.
class _$VideoRequestCWProxyImpl implements _$VideoRequestCWProxy {
  const _$VideoRequestCWProxyImpl(this._value);

  final VideoRequest _value;

  @override
  VideoRequest confirmRequest(bool confirmRequest) =>
      call(confirmRequest: confirmRequest);

  @override
  VideoRequest requestId(String requestId) => call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `VideoRequest(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// VideoRequest(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  VideoRequest call({
    Object? confirmRequest = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return VideoRequest(
      confirmRequest:
          confirmRequest == const $CopyWithPlaceholder() ||
              confirmRequest == null
          ? _value.confirmRequest
          // ignore: cast_nullable_to_non_nullable
          : confirmRequest as bool,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
    );
  }
}

extension $VideoRequestCopyWith on VideoRequest {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfVideoRequest.copyWith(...)` or `instanceOfVideoRequest.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$VideoRequestCWProxy get copyWith => _$VideoRequestCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

VideoRequest _$VideoRequestFromJson(Map<String, dynamic> json) =>
    $checkedCreate('VideoRequest', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['confirmRequest', 'requestId']);
      final val = VideoRequest(
        confirmRequest: $checkedConvert('confirmRequest', (v) => v as bool),
        requestId: $checkedConvert('requestId', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$VideoRequestToJson(VideoRequest instance) =>
    <String, dynamic>{
      'confirmRequest': instance.confirmRequest,
      'requestId': instance.requestId,
    };
