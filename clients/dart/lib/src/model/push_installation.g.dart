// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'push_installation.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PushInstallationCWProxy {
  PushInstallation installationId(String installationId);

  PushInstallation version(int version);

  PushInstallation enabled(bool enabled);

  PushInstallation transport(PushInstallationTransportEnum? transport);

  PushInstallation language(PushInstallationLanguageEnum language);

  PushInstallation updatedAt(int? updatedAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PushInstallation(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PushInstallation(...).copyWith(id: 12, name: "My name")
  /// ```
  PushInstallation call({
    String installationId,
    int version,
    bool enabled,
    PushInstallationTransportEnum? transport,
    PushInstallationLanguageEnum language,
    int? updatedAt,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPushInstallation.copyWith(...)` or call `instanceOfPushInstallation.copyWith.fieldName(value)` for a single field.
class _$PushInstallationCWProxyImpl implements _$PushInstallationCWProxy {
  const _$PushInstallationCWProxyImpl(this._value);

  final PushInstallation _value;

  @override
  PushInstallation installationId(String installationId) =>
      call(installationId: installationId);

  @override
  PushInstallation version(int version) => call(version: version);

  @override
  PushInstallation enabled(bool enabled) => call(enabled: enabled);

  @override
  PushInstallation transport(PushInstallationTransportEnum? transport) =>
      call(transport: transport);

  @override
  PushInstallation language(PushInstallationLanguageEnum language) =>
      call(language: language);

  @override
  PushInstallation updatedAt(int? updatedAt) => call(updatedAt: updatedAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PushInstallation(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PushInstallation(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PushInstallation call({
    Object? installationId = const $CopyWithPlaceholder(),
    Object? version = const $CopyWithPlaceholder(),
    Object? enabled = const $CopyWithPlaceholder(),
    Object? transport = const $CopyWithPlaceholder(),
    Object? language = const $CopyWithPlaceholder(),
    Object? updatedAt = const $CopyWithPlaceholder(),
  }) {
    return PushInstallation(
      installationId:
          installationId == const $CopyWithPlaceholder() ||
              installationId == null
          ? _value.installationId
          // ignore: cast_nullable_to_non_nullable
          : installationId as String,
      version: version == const $CopyWithPlaceholder() || version == null
          ? _value.version
          // ignore: cast_nullable_to_non_nullable
          : version as int,
      enabled: enabled == const $CopyWithPlaceholder() || enabled == null
          ? _value.enabled
          // ignore: cast_nullable_to_non_nullable
          : enabled as bool,
      transport: transport == const $CopyWithPlaceholder()
          ? _value.transport
          // ignore: cast_nullable_to_non_nullable
          : transport as PushInstallationTransportEnum?,
      language: language == const $CopyWithPlaceholder() || language == null
          ? _value.language
          // ignore: cast_nullable_to_non_nullable
          : language as PushInstallationLanguageEnum,
      updatedAt: updatedAt == const $CopyWithPlaceholder()
          ? _value.updatedAt
          // ignore: cast_nullable_to_non_nullable
          : updatedAt as int?,
    );
  }
}

extension $PushInstallationCopyWith on PushInstallation {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPushInstallation.copyWith(...)` or `instanceOfPushInstallation.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PushInstallationCWProxy get copyWith => _$PushInstallationCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PushInstallation _$PushInstallationFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PushInstallation', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'installationId',
          'version',
          'enabled',
          'transport',
          'language',
          'updatedAt',
        ],
      );
      final val = PushInstallation(
        installationId: $checkedConvert('installationId', (v) => v as String),
        version: $checkedConvert('version', (v) => (v as num).toInt()),
        enabled: $checkedConvert('enabled', (v) => v as bool),
        transport: $checkedConvert(
          'transport',
          (v) => $enumDecodeNullable(_$PushInstallationTransportEnumEnumMap, v),
        ),
        language: $checkedConvert(
          'language',
          (v) => $enumDecode(_$PushInstallationLanguageEnumEnumMap, v),
        ),
        updatedAt: $checkedConvert('updatedAt', (v) => (v as num?)?.toInt()),
      );
      return val;
    });

Map<String, dynamic> _$PushInstallationToJson(PushInstallation instance) =>
    <String, dynamic>{
      'installationId': instance.installationId,
      'version': instance.version,
      'enabled': instance.enabled,
      'transport': _$PushInstallationTransportEnumEnumMap[instance.transport],
      'language': _$PushInstallationLanguageEnumEnumMap[instance.language]!,
      'updatedAt': instance.updatedAt,
    };

const _$PushInstallationTransportEnumEnumMap = {
  PushInstallationTransportEnum.webpush: 'webpush',
  PushInstallationTransportEnum.fcm: 'fcm',
};

const _$PushInstallationLanguageEnumEnumMap = {
  PushInstallationLanguageEnum.en: 'en',
  PushInstallationLanguageEnum.ar: 'ar',
};
