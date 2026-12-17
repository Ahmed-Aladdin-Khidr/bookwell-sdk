// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'directory_profile.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$DirectoryProfileCWProxy {
  DirectoryProfile name(String name);

  DirectoryProfile nameAr(String nameAr);

  DirectoryProfile specialty(String specialty);

  DirectoryProfile specialtyAr(String specialtyAr);

  DirectoryProfile location(String location);

  DirectoryProfile locationAr(String locationAr);

  DirectoryProfile description(String description);

  DirectoryProfile descriptionAr(String descriptionAr);

  DirectoryProfile publicPhone(String publicPhone);

  DirectoryProfile additionalPublicPhones(Set<String>? additionalPublicPhones);

  DirectoryProfile publicEmail(String publicEmail);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `DirectoryProfile(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// DirectoryProfile(...).copyWith(id: 12, name: "My name")
  /// ```
  DirectoryProfile call({
    String name,
    String nameAr,
    String specialty,
    String specialtyAr,
    String location,
    String locationAr,
    String description,
    String descriptionAr,
    String publicPhone,
    Set<String>? additionalPublicPhones,
    String publicEmail,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfDirectoryProfile.copyWith(...)` or call `instanceOfDirectoryProfile.copyWith.fieldName(value)` for a single field.
class _$DirectoryProfileCWProxyImpl implements _$DirectoryProfileCWProxy {
  const _$DirectoryProfileCWProxyImpl(this._value);

  final DirectoryProfile _value;

  @override
  DirectoryProfile name(String name) => call(name: name);

  @override
  DirectoryProfile nameAr(String nameAr) => call(nameAr: nameAr);

  @override
  DirectoryProfile specialty(String specialty) => call(specialty: specialty);

  @override
  DirectoryProfile specialtyAr(String specialtyAr) =>
      call(specialtyAr: specialtyAr);

  @override
  DirectoryProfile location(String location) => call(location: location);

  @override
  DirectoryProfile locationAr(String locationAr) =>
      call(locationAr: locationAr);

  @override
  DirectoryProfile description(String description) =>
      call(description: description);

  @override
  DirectoryProfile descriptionAr(String descriptionAr) =>
      call(descriptionAr: descriptionAr);

  @override
  DirectoryProfile publicPhone(String publicPhone) =>
      call(publicPhone: publicPhone);

  @override
  DirectoryProfile additionalPublicPhones(
    Set<String>? additionalPublicPhones,
  ) => call(additionalPublicPhones: additionalPublicPhones);

  @override
  DirectoryProfile publicEmail(String publicEmail) =>
      call(publicEmail: publicEmail);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `DirectoryProfile(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// DirectoryProfile(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  DirectoryProfile call({
    Object? name = const $CopyWithPlaceholder(),
    Object? nameAr = const $CopyWithPlaceholder(),
    Object? specialty = const $CopyWithPlaceholder(),
    Object? specialtyAr = const $CopyWithPlaceholder(),
    Object? location = const $CopyWithPlaceholder(),
    Object? locationAr = const $CopyWithPlaceholder(),
    Object? description = const $CopyWithPlaceholder(),
    Object? descriptionAr = const $CopyWithPlaceholder(),
    Object? publicPhone = const $CopyWithPlaceholder(),
    Object? additionalPublicPhones = const $CopyWithPlaceholder(),
    Object? publicEmail = const $CopyWithPlaceholder(),
  }) {
    return DirectoryProfile(
      name: name == const $CopyWithPlaceholder() || name == null
          ? _value.name
          // ignore: cast_nullable_to_non_nullable
          : name as String,
      nameAr: nameAr == const $CopyWithPlaceholder() || nameAr == null
          ? _value.nameAr
          // ignore: cast_nullable_to_non_nullable
          : nameAr as String,
      specialty: specialty == const $CopyWithPlaceholder() || specialty == null
          ? _value.specialty
          // ignore: cast_nullable_to_non_nullable
          : specialty as String,
      specialtyAr:
          specialtyAr == const $CopyWithPlaceholder() || specialtyAr == null
          ? _value.specialtyAr
          // ignore: cast_nullable_to_non_nullable
          : specialtyAr as String,
      location: location == const $CopyWithPlaceholder() || location == null
          ? _value.location
          // ignore: cast_nullable_to_non_nullable
          : location as String,
      locationAr:
          locationAr == const $CopyWithPlaceholder() || locationAr == null
          ? _value.locationAr
          // ignore: cast_nullable_to_non_nullable
          : locationAr as String,
      description:
          description == const $CopyWithPlaceholder() || description == null
          ? _value.description
          // ignore: cast_nullable_to_non_nullable
          : description as String,
      descriptionAr:
          descriptionAr == const $CopyWithPlaceholder() || descriptionAr == null
          ? _value.descriptionAr
          // ignore: cast_nullable_to_non_nullable
          : descriptionAr as String,
      publicPhone:
          publicPhone == const $CopyWithPlaceholder() || publicPhone == null
          ? _value.publicPhone
          // ignore: cast_nullable_to_non_nullable
          : publicPhone as String,
      additionalPublicPhones:
          additionalPublicPhones == const $CopyWithPlaceholder()
          ? _value.additionalPublicPhones
          // ignore: cast_nullable_to_non_nullable
          : additionalPublicPhones as Set<String>?,
      publicEmail:
          publicEmail == const $CopyWithPlaceholder() || publicEmail == null
          ? _value.publicEmail
          // ignore: cast_nullable_to_non_nullable
          : publicEmail as String,
    );
  }
}

extension $DirectoryProfileCopyWith on DirectoryProfile {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfDirectoryProfile.copyWith(...)` or `instanceOfDirectoryProfile.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$DirectoryProfileCWProxy get copyWith => _$DirectoryProfileCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

DirectoryProfile _$DirectoryProfileFromJson(Map<String, dynamic> json) =>
    $checkedCreate('DirectoryProfile', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'name',
          'nameAr',
          'specialty',
          'specialtyAr',
          'location',
          'locationAr',
          'description',
          'descriptionAr',
          'publicPhone',
          'publicEmail',
        ],
      );
      final val = DirectoryProfile(
        name: $checkedConvert('name', (v) => v as String),
        nameAr: $checkedConvert('nameAr', (v) => v as String),
        specialty: $checkedConvert('specialty', (v) => v as String),
        specialtyAr: $checkedConvert('specialtyAr', (v) => v as String),
        location: $checkedConvert('location', (v) => v as String),
        locationAr: $checkedConvert('locationAr', (v) => v as String),
        description: $checkedConvert('description', (v) => v as String),
        descriptionAr: $checkedConvert('descriptionAr', (v) => v as String),
        publicPhone: $checkedConvert('publicPhone', (v) => v as String),
        additionalPublicPhones: $checkedConvert(
          'additionalPublicPhones',
          (v) => (v as List<dynamic>?)?.map((e) => e as String).toSet(),
        ),
        publicEmail: $checkedConvert('publicEmail', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$DirectoryProfileToJson(DirectoryProfile instance) =>
    <String, dynamic>{
      'name': instance.name,
      'nameAr': instance.nameAr,
      'specialty': instance.specialty,
      'specialtyAr': instance.specialtyAr,
      'location': instance.location,
      'locationAr': instance.locationAr,
      'description': instance.description,
      'descriptionAr': instance.descriptionAr,
      'publicPhone': instance.publicPhone,
      'additionalPublicPhones': ?instance.additionalPublicPhones?.toList(),
      'publicEmail': instance.publicEmail,
    };
