// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'web_push_registration.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$WebPushRegistrationCWProxy {
  WebPushRegistration installationId(String installationId);

  WebPushRegistration requestId(String requestId);

  WebPushRegistration expectedVersion(int expectedVersion);

  WebPushRegistration confirmPermission(bool confirmPermission);

  WebPushRegistration language(WebPushRegistrationLanguageEnum language);

  WebPushRegistration endpoint(String endpoint);

  WebPushRegistration p256dh(String p256dh);

  WebPushRegistration auth(String auth);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `WebPushRegistration(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// WebPushRegistration(...).copyWith(id: 12, name: "My name")
  /// ```
  WebPushRegistration call({
    String installationId,
    String requestId,
    int expectedVersion,
    bool confirmPermission,
    WebPushRegistrationLanguageEnum language,
    String endpoint,
    String p256dh,
    String auth,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfWebPushRegistration.copyWith(...)` or call `instanceOfWebPushRegistration.copyWith.fieldName(value)` for a single field.
class _$WebPushRegistrationCWProxyImpl implements _$WebPushRegistrationCWProxy {
  const _$WebPushRegistrationCWProxyImpl(this._value);

  final WebPushRegistration _value;

  @override
  WebPushRegistration installationId(String installationId) =>
      call(installationId: installationId);

  @override
  WebPushRegistration requestId(String requestId) => call(requestId: requestId);

  @override
  WebPushRegistration expectedVersion(int expectedVersion) =>
      call(expectedVersion: expectedVersion);

  @override
  WebPushRegistration confirmPermission(bool confirmPermission) =>
      call(confirmPermission: confirmPermission);

  @override
  WebPushRegistration language(WebPushRegistrationLanguageEnum language) =>
      call(language: language);

  @override
  WebPushRegistration endpoint(String endpoint) => call(endpoint: endpoint);

  @override
  WebPushRegistration p256dh(String p256dh) => call(p256dh: p256dh);

  @override
  WebPushRegistration auth(String auth) => call(auth: auth);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `WebPushRegistration(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// WebPushRegistration(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  WebPushRegistration call({
    Object? installationId = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
    Object? expectedVersion = const $CopyWithPlaceholder(),
    Object? confirmPermission = const $CopyWithPlaceholder(),
    Object? language = const $CopyWithPlaceholder(),
    Object? endpoint = const $CopyWithPlaceholder(),
    Object? p256dh = const $CopyWithPlaceholder(),
    Object? auth = const $CopyWithPlaceholder(),
  }) {
    return WebPushRegistration(
      installationId:
          installationId == const $CopyWithPlaceholder() ||
              installationId == null
          ? _value.installationId
          // ignore: cast_nullable_to_non_nullable
          : installationId as String,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
      expectedVersion:
          expectedVersion == const $CopyWithPlaceholder() ||
              expectedVersion == null
          ? _value.expectedVersion
          // ignore: cast_nullable_to_non_nullable
          : expectedVersion as int,
      confirmPermission:
          confirmPermission == const $CopyWithPlaceholder() ||
              confirmPermission == null
          ? _value.confirmPermission
          // ignore: cast_nullable_to_non_nullable
          : confirmPermission as bool,
      language: language == const $CopyWithPlaceholder() || language == null
          ? _value.language
          // ignore: cast_nullable_to_non_nullable
          : language as WebPushRegistrationLanguageEnum,
      endpoint: endpoint == const $CopyWithPlaceholder() || endpoint == null
          ? _value.endpoint
          // ignore: cast_nullable_to_non_nullable
          : endpoint as String,
      p256dh: p256dh == const $CopyWithPlaceholder() || p256dh == null
          ? _value.p256dh
          // ignore: cast_nullable_to_non_nullable
          : p256dh as String,
      auth: auth == const $CopyWithPlaceholder() || auth == null
          ? _value.auth
          // ignore: cast_nullable_to_non_nullable
          : auth as String,
    );
  }
}

extension $WebPushRegistrationCopyWith on WebPushRegistration {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfWebPushRegistration.copyWith(...)` or `instanceOfWebPushRegistration.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$WebPushRegistrationCWProxy get copyWith =>
      _$WebPushRegistrationCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

WebPushRegistration _$WebPushRegistrationFromJson(Map<String, dynamic> json) =>
    $checkedCreate('WebPushRegistration', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'installationId',
          'requestId',
          'expectedVersion',
          'confirmPermission',
          'language',
          'endpoint',
          'p256dh',
          'auth',
        ],
      );
      final val = WebPushRegistration(
        installationId: $checkedConvert('installationId', (v) => v as String),
        requestId: $checkedConvert('requestId', (v) => v as String),
        expectedVersion: $checkedConvert(
          'expectedVersion',
          (v) => (v as num).toInt(),
        ),
        confirmPermission: $checkedConvert(
          'confirmPermission',
          (v) => v as bool,
        ),
        language: $checkedConvert(
          'language',
          (v) => $enumDecode(_$WebPushRegistrationLanguageEnumEnumMap, v),
        ),
        endpoint: $checkedConvert('endpoint', (v) => v as String),
        p256dh: $checkedConvert('p256dh', (v) => v as String),
        auth: $checkedConvert('auth', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$WebPushRegistrationToJson(
  WebPushRegistration instance,
) => <String, dynamic>{
  'installationId': instance.installationId,
  'requestId': instance.requestId,
  'expectedVersion': instance.expectedVersion,
  'confirmPermission': instance.confirmPermission,
  'language': _$WebPushRegistrationLanguageEnumEnumMap[instance.language]!,
  'endpoint': instance.endpoint,
  'p256dh': instance.p256dh,
  'auth': instance.auth,
};

const _$WebPushRegistrationLanguageEnumEnumMap = {
  WebPushRegistrationLanguageEnum.en: 'en',
  WebPushRegistrationLanguageEnum.ar: 'ar',
};
