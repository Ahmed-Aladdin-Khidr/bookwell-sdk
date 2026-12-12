// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'directory_settings.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$DirectorySettingsCWProxy {
  DirectorySettings published(bool published);

  DirectorySettings profile(DirectoryProfile? profile);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `DirectorySettings(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// DirectorySettings(...).copyWith(id: 12, name: "My name")
  /// ```
  DirectorySettings call({bool published, DirectoryProfile? profile});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfDirectorySettings.copyWith(...)` or call `instanceOfDirectorySettings.copyWith.fieldName(value)` for a single field.
class _$DirectorySettingsCWProxyImpl implements _$DirectorySettingsCWProxy {
  const _$DirectorySettingsCWProxyImpl(this._value);

  final DirectorySettings _value;

  @override
  DirectorySettings published(bool published) => call(published: published);

  @override
  DirectorySettings profile(DirectoryProfile? profile) =>
      call(profile: profile);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `DirectorySettings(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// DirectorySettings(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  DirectorySettings call({
    Object? published = const $CopyWithPlaceholder(),
    Object? profile = const $CopyWithPlaceholder(),
  }) {
    return DirectorySettings(
      published: published == const $CopyWithPlaceholder() || published == null
          ? _value.published
          // ignore: cast_nullable_to_non_nullable
          : published as bool,
      profile: profile == const $CopyWithPlaceholder()
          ? _value.profile
          // ignore: cast_nullable_to_non_nullable
          : profile as DirectoryProfile?,
    );
  }
}

extension $DirectorySettingsCopyWith on DirectorySettings {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfDirectorySettings.copyWith(...)` or `instanceOfDirectorySettings.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$DirectorySettingsCWProxy get copyWith =>
      _$DirectorySettingsCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

DirectorySettings _$DirectorySettingsFromJson(Map<String, dynamic> json) =>
    $checkedCreate('DirectorySettings', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['published']);
      final val = DirectorySettings(
        published: $checkedConvert('published', (v) => v as bool),
        profile: $checkedConvert(
          'profile',
          (v) => v == null
              ? null
              : DirectoryProfile.fromJson(v as Map<String, dynamic>),
        ),
      );
      return val;
    });

Map<String, dynamic> _$DirectorySettingsToJson(DirectorySettings instance) =>
    <String, dynamic>{
      'published': instance.published,
      'profile': ?instance.profile?.toJson(),
    };
