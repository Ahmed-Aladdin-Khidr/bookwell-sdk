// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'calendly_authorization.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$CalendlyAuthorizationCWProxy {
  CalendlyAuthorization authorizationUrl(String authorizationUrl);

  CalendlyAuthorization expiresAt(int expiresAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `CalendlyAuthorization(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// CalendlyAuthorization(...).copyWith(id: 12, name: "My name")
  /// ```
  CalendlyAuthorization call({String authorizationUrl, int expiresAt});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfCalendlyAuthorization.copyWith(...)` or call `instanceOfCalendlyAuthorization.copyWith.fieldName(value)` for a single field.
class _$CalendlyAuthorizationCWProxyImpl
    implements _$CalendlyAuthorizationCWProxy {
  const _$CalendlyAuthorizationCWProxyImpl(this._value);

  final CalendlyAuthorization _value;

  @override
  CalendlyAuthorization authorizationUrl(String authorizationUrl) =>
      call(authorizationUrl: authorizationUrl);

  @override
  CalendlyAuthorization expiresAt(int expiresAt) => call(expiresAt: expiresAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `CalendlyAuthorization(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// CalendlyAuthorization(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  CalendlyAuthorization call({
    Object? authorizationUrl = const $CopyWithPlaceholder(),
    Object? expiresAt = const $CopyWithPlaceholder(),
  }) {
    return CalendlyAuthorization(
      authorizationUrl:
          authorizationUrl == const $CopyWithPlaceholder() ||
              authorizationUrl == null
          ? _value.authorizationUrl
          // ignore: cast_nullable_to_non_nullable
          : authorizationUrl as String,
      expiresAt: expiresAt == const $CopyWithPlaceholder() || expiresAt == null
          ? _value.expiresAt
          // ignore: cast_nullable_to_non_nullable
          : expiresAt as int,
    );
  }
}

extension $CalendlyAuthorizationCopyWith on CalendlyAuthorization {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfCalendlyAuthorization.copyWith(...)` or `instanceOfCalendlyAuthorization.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$CalendlyAuthorizationCWProxy get copyWith =>
      _$CalendlyAuthorizationCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

CalendlyAuthorization _$CalendlyAuthorizationFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('CalendlyAuthorization', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['authorizationUrl', 'expiresAt']);
  final val = CalendlyAuthorization(
    authorizationUrl: $checkedConvert('authorizationUrl', (v) => v as String),
    expiresAt: $checkedConvert('expiresAt', (v) => (v as num).toInt()),
  );
  return val;
});

Map<String, dynamic> _$CalendlyAuthorizationToJson(
  CalendlyAuthorization instance,
) => <String, dynamic>{
  'authorizationUrl': instance.authorizationUrl,
  'expiresAt': instance.expiresAt,
};
