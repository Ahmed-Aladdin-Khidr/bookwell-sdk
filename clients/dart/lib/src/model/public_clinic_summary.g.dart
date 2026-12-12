// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'public_clinic_summary.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PublicClinicSummaryCWProxy {
  PublicClinicSummary clinicId(int clinicId);

  PublicClinicSummary slug(String slug);

  PublicClinicSummary name(String name);

  PublicClinicSummary nameAr(String nameAr);

  PublicClinicSummary specialty(String specialty);

  PublicClinicSummary specialtyAr(String specialtyAr);

  PublicClinicSummary location(String location);

  PublicClinicSummary locationAr(String locationAr);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PublicClinicSummary(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PublicClinicSummary(...).copyWith(id: 12, name: "My name")
  /// ```
  PublicClinicSummary call({
    int clinicId,
    String slug,
    String name,
    String nameAr,
    String specialty,
    String specialtyAr,
    String location,
    String locationAr,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPublicClinicSummary.copyWith(...)` or call `instanceOfPublicClinicSummary.copyWith.fieldName(value)` for a single field.
class _$PublicClinicSummaryCWProxyImpl implements _$PublicClinicSummaryCWProxy {
  const _$PublicClinicSummaryCWProxyImpl(this._value);

  final PublicClinicSummary _value;

  @override
  PublicClinicSummary clinicId(int clinicId) => call(clinicId: clinicId);

  @override
  PublicClinicSummary slug(String slug) => call(slug: slug);

  @override
  PublicClinicSummary name(String name) => call(name: name);

  @override
  PublicClinicSummary nameAr(String nameAr) => call(nameAr: nameAr);

  @override
  PublicClinicSummary specialty(String specialty) => call(specialty: specialty);

  @override
  PublicClinicSummary specialtyAr(String specialtyAr) =>
      call(specialtyAr: specialtyAr);

  @override
  PublicClinicSummary location(String location) => call(location: location);

  @override
  PublicClinicSummary locationAr(String locationAr) =>
      call(locationAr: locationAr);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PublicClinicSummary(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PublicClinicSummary(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PublicClinicSummary call({
    Object? clinicId = const $CopyWithPlaceholder(),
    Object? slug = const $CopyWithPlaceholder(),
    Object? name = const $CopyWithPlaceholder(),
    Object? nameAr = const $CopyWithPlaceholder(),
    Object? specialty = const $CopyWithPlaceholder(),
    Object? specialtyAr = const $CopyWithPlaceholder(),
    Object? location = const $CopyWithPlaceholder(),
    Object? locationAr = const $CopyWithPlaceholder(),
  }) {
    return PublicClinicSummary(
      clinicId: clinicId == const $CopyWithPlaceholder() || clinicId == null
          ? _value.clinicId
          // ignore: cast_nullable_to_non_nullable
          : clinicId as int,
      slug: slug == const $CopyWithPlaceholder() || slug == null
          ? _value.slug
          // ignore: cast_nullable_to_non_nullable
          : slug as String,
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
    );
  }
}

extension $PublicClinicSummaryCopyWith on PublicClinicSummary {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPublicClinicSummary.copyWith(...)` or `instanceOfPublicClinicSummary.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PublicClinicSummaryCWProxy get copyWith =>
      _$PublicClinicSummaryCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PublicClinicSummary _$PublicClinicSummaryFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PublicClinicSummary', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'clinicId',
          'slug',
          'name',
          'nameAr',
          'specialty',
          'specialtyAr',
          'location',
          'locationAr',
        ],
      );
      final val = PublicClinicSummary(
        clinicId: $checkedConvert('clinicId', (v) => (v as num).toInt()),
        slug: $checkedConvert('slug', (v) => v as String),
        name: $checkedConvert('name', (v) => v as String),
        nameAr: $checkedConvert('nameAr', (v) => v as String),
        specialty: $checkedConvert('specialty', (v) => v as String),
        specialtyAr: $checkedConvert('specialtyAr', (v) => v as String),
        location: $checkedConvert('location', (v) => v as String),
        locationAr: $checkedConvert('locationAr', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$PublicClinicSummaryToJson(
  PublicClinicSummary instance,
) => <String, dynamic>{
  'clinicId': instance.clinicId,
  'slug': instance.slug,
  'name': instance.name,
  'nameAr': instance.nameAr,
  'specialty': instance.specialty,
  'specialtyAr': instance.specialtyAr,
  'location': instance.location,
  'locationAr': instance.locationAr,
};
