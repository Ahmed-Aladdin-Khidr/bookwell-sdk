// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'api_error.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ApiErrorCWProxy {
  ApiError code(String code);

  ApiError requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ApiError(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ApiError(...).copyWith(id: 12, name: "My name")
  /// ```
  ApiError call({String code, String requestId});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfApiError.copyWith(...)` or call `instanceOfApiError.copyWith.fieldName(value)` for a single field.
class _$ApiErrorCWProxyImpl implements _$ApiErrorCWProxy {
  const _$ApiErrorCWProxyImpl(this._value);

  final ApiError _value;

  @override
  ApiError code(String code) => call(code: code);

  @override
  ApiError requestId(String requestId) => call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ApiError(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ApiError(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ApiError call({
    Object? code = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return ApiError(
      code: code == const $CopyWithPlaceholder() || code == null
          ? _value.code
          // ignore: cast_nullable_to_non_nullable
          : code as String,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
    );
  }
}

extension $ApiErrorCopyWith on ApiError {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfApiError.copyWith(...)` or `instanceOfApiError.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ApiErrorCWProxy get copyWith => _$ApiErrorCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ApiError _$ApiErrorFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ApiError', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['code', 'requestId']);
      final val = ApiError(
        code: $checkedConvert('code', (v) => v as String),
        requestId: $checkedConvert('requestId', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$ApiErrorToJson(ApiError instance) => <String, dynamic>{
  'code': instance.code,
  'requestId': instance.requestId,
};
