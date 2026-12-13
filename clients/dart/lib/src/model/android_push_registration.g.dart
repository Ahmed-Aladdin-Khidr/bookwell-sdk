// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'android_push_registration.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AndroidPushRegistrationCWProxy {
  AndroidPushRegistration installationId(String installationId);

  AndroidPushRegistration requestId(String requestId);

  AndroidPushRegistration expectedVersion(int expectedVersion);

  AndroidPushRegistration confirmPermission(bool confirmPermission);

  AndroidPushRegistration language(
    AndroidPushRegistrationLanguageEnum language,
  );

  AndroidPushRegistration token(String token);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AndroidPushRegistration(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AndroidPushRegistration(...).copyWith(id: 12, name: "My name")
  /// ```
  AndroidPushRegistration call({
    String installationId,
    String requestId,
    int expectedVersion,
    bool confirmPermission,
    AndroidPushRegistrationLanguageEnum language,
    String token,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAndroidPushRegistration.copyWith(...)` or call `instanceOfAndroidPushRegistration.copyWith.fieldName(value)` for a single field.
class _$AndroidPushRegistrationCWProxyImpl
    implements _$AndroidPushRegistrationCWProxy {
  const _$AndroidPushRegistrationCWProxyImpl(this._value);

  final AndroidPushRegistration _value;

  @override
  AndroidPushRegistration installationId(String installationId) =>
      call(installationId: installationId);

  @override
  AndroidPushRegistration requestId(String requestId) =>
      call(requestId: requestId);

  @override
  AndroidPushRegistration expectedVersion(int expectedVersion) =>
      call(expectedVersion: expectedVersion);

  @override
  AndroidPushRegistration confirmPermission(bool confirmPermission) =>
      call(confirmPermission: confirmPermission);

  @override
  AndroidPushRegistration language(
    AndroidPushRegistrationLanguageEnum language,
  ) => call(language: language);

  @override
  AndroidPushRegistration token(String token) => call(token: token);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AndroidPushRegistration(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AndroidPushRegistration(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AndroidPushRegistration call({
    Object? installationId = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
    Object? expectedVersion = const $CopyWithPlaceholder(),
    Object? confirmPermission = const $CopyWithPlaceholder(),
    Object? language = const $CopyWithPlaceholder(),
    Object? token = const $CopyWithPlaceholder(),
  }) {
    return AndroidPushRegistration(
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
          : language as AndroidPushRegistrationLanguageEnum,
      token: token == const $CopyWithPlaceholder() || token == null
          ? _value.token
          // ignore: cast_nullable_to_non_nullable
          : token as String,
    );
  }
}

extension $AndroidPushRegistrationCopyWith on AndroidPushRegistration {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAndroidPushRegistration.copyWith(...)` or `instanceOfAndroidPushRegistration.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AndroidPushRegistrationCWProxy get copyWith =>
      _$AndroidPushRegistrationCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AndroidPushRegistration _$AndroidPushRegistrationFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('AndroidPushRegistration', json, ($checkedConvert) {
  $checkKeys(
    json,
    requiredKeys: const [
      'installationId',
      'requestId',
      'expectedVersion',
      'confirmPermission',
      'language',
      'token',
    ],
  );
  final val = AndroidPushRegistration(
    installationId: $checkedConvert('installationId', (v) => v as String),
    requestId: $checkedConvert('requestId', (v) => v as String),
    expectedVersion: $checkedConvert(
      'expectedVersion',
      (v) => (v as num).toInt(),
    ),
    confirmPermission: $checkedConvert('confirmPermission', (v) => v as bool),
    language: $checkedConvert(
      'language',
      (v) => $enumDecode(_$AndroidPushRegistrationLanguageEnumEnumMap, v),
    ),
    token: $checkedConvert('token', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$AndroidPushRegistrationToJson(
  AndroidPushRegistration instance,
) => <String, dynamic>{
  'installationId': instance.installationId,
  'requestId': instance.requestId,
  'expectedVersion': instance.expectedVersion,
  'confirmPermission': instance.confirmPermission,
  'language': _$AndroidPushRegistrationLanguageEnumEnumMap[instance.language]!,
  'token': instance.token,
};

const _$AndroidPushRegistrationLanguageEnumEnumMap = {
  AndroidPushRegistrationLanguageEnum.en: 'en',
  AndroidPushRegistrationLanguageEnum.ar: 'ar',
};
