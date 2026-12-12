// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'profile_update.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ProfileUpdateCWProxy {
  ProfileUpdate name(String name);

  ProfileUpdate phone(String phone);

  ProfileUpdate language(ProfileUpdateLanguageEnum language);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ProfileUpdate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ProfileUpdate(...).copyWith(id: 12, name: "My name")
  /// ```
  ProfileUpdate call({
    String name,
    String phone,
    ProfileUpdateLanguageEnum language,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfProfileUpdate.copyWith(...)` or call `instanceOfProfileUpdate.copyWith.fieldName(value)` for a single field.
class _$ProfileUpdateCWProxyImpl implements _$ProfileUpdateCWProxy {
  const _$ProfileUpdateCWProxyImpl(this._value);

  final ProfileUpdate _value;

  @override
  ProfileUpdate name(String name) => call(name: name);

  @override
  ProfileUpdate phone(String phone) => call(phone: phone);

  @override
  ProfileUpdate language(ProfileUpdateLanguageEnum language) =>
      call(language: language);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ProfileUpdate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ProfileUpdate(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ProfileUpdate call({
    Object? name = const $CopyWithPlaceholder(),
    Object? phone = const $CopyWithPlaceholder(),
    Object? language = const $CopyWithPlaceholder(),
  }) {
    return ProfileUpdate(
      name: name == const $CopyWithPlaceholder() || name == null
          ? _value.name
          // ignore: cast_nullable_to_non_nullable
          : name as String,
      phone: phone == const $CopyWithPlaceholder() || phone == null
          ? _value.phone
          // ignore: cast_nullable_to_non_nullable
          : phone as String,
      language: language == const $CopyWithPlaceholder() || language == null
          ? _value.language
          // ignore: cast_nullable_to_non_nullable
          : language as ProfileUpdateLanguageEnum,
    );
  }
}

extension $ProfileUpdateCopyWith on ProfileUpdate {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfProfileUpdate.copyWith(...)` or `instanceOfProfileUpdate.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ProfileUpdateCWProxy get copyWith => _$ProfileUpdateCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ProfileUpdate _$ProfileUpdateFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ProfileUpdate', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['name', 'phone', 'language']);
      final val = ProfileUpdate(
        name: $checkedConvert('name', (v) => v as String),
        phone: $checkedConvert('phone', (v) => v as String),
        language: $checkedConvert(
          'language',
          (v) => $enumDecode(_$ProfileUpdateLanguageEnumEnumMap, v),
        ),
      );
      return val;
    });

Map<String, dynamic> _$ProfileUpdateToJson(ProfileUpdate instance) =>
    <String, dynamic>{
      'name': instance.name,
      'phone': instance.phone,
      'language': _$ProfileUpdateLanguageEnumEnumMap[instance.language]!,
    };

const _$ProfileUpdateLanguageEnumEnumMap = {
  ProfileUpdateLanguageEnum.en: 'en',
  ProfileUpdateLanguageEnum.ar: 'ar',
};
