// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'directory_update.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$DirectoryUpdateCWProxy {
  DirectoryUpdate published(bool published);

  DirectoryUpdate profile(DirectoryProfile? profile);

  DirectoryUpdate confirmPublic(bool? confirmPublic);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `DirectoryUpdate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// DirectoryUpdate(...).copyWith(id: 12, name: "My name")
  /// ```
  DirectoryUpdate call({
    bool published,
    DirectoryProfile? profile,
    bool? confirmPublic,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfDirectoryUpdate.copyWith(...)` or call `instanceOfDirectoryUpdate.copyWith.fieldName(value)` for a single field.
class _$DirectoryUpdateCWProxyImpl implements _$DirectoryUpdateCWProxy {
  const _$DirectoryUpdateCWProxyImpl(this._value);

  final DirectoryUpdate _value;

  @override
  DirectoryUpdate published(bool published) => call(published: published);

  @override
  DirectoryUpdate profile(DirectoryProfile? profile) => call(profile: profile);

  @override
  DirectoryUpdate confirmPublic(bool? confirmPublic) =>
      call(confirmPublic: confirmPublic);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `DirectoryUpdate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// DirectoryUpdate(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  DirectoryUpdate call({
    Object? published = const $CopyWithPlaceholder(),
    Object? profile = const $CopyWithPlaceholder(),
    Object? confirmPublic = const $CopyWithPlaceholder(),
  }) {
    return DirectoryUpdate(
      published: published == const $CopyWithPlaceholder() || published == null
          ? _value.published
          // ignore: cast_nullable_to_non_nullable
          : published as bool,
      profile: profile == const $CopyWithPlaceholder()
          ? _value.profile
          // ignore: cast_nullable_to_non_nullable
          : profile as DirectoryProfile?,
      confirmPublic: confirmPublic == const $CopyWithPlaceholder()
          ? _value.confirmPublic
          // ignore: cast_nullable_to_non_nullable
          : confirmPublic as bool?,
    );
  }
}

extension $DirectoryUpdateCopyWith on DirectoryUpdate {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfDirectoryUpdate.copyWith(...)` or `instanceOfDirectoryUpdate.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$DirectoryUpdateCWProxy get copyWith => _$DirectoryUpdateCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

DirectoryUpdate _$DirectoryUpdateFromJson(Map<String, dynamic> json) =>
    $checkedCreate('DirectoryUpdate', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['published']);
      final val = DirectoryUpdate(
        published: $checkedConvert('published', (v) => v as bool),
        profile: $checkedConvert(
          'profile',
          (v) => v == null
              ? null
              : DirectoryProfile.fromJson(v as Map<String, dynamic>),
        ),
        confirmPublic: $checkedConvert('confirmPublic', (v) => v as bool?),
      );
      return val;
    });

Map<String, dynamic> _$DirectoryUpdateToJson(DirectoryUpdate instance) =>
    <String, dynamic>{
      'published': instance.published,
      'profile': ?instance.profile?.toJson(),
      'confirmPublic': ?instance.confirmPublic,
    };
