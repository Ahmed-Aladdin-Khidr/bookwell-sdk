// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'appointment_clinic.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AppointmentClinicCWProxy {
  AppointmentClinic clinicId(int clinicId);

  AppointmentClinic slug(String slug);

  AppointmentClinic name(String name);

  AppointmentClinic nameAr(String nameAr);

  AppointmentClinic location(String location);

  AppointmentClinic locationAr(String locationAr);

  AppointmentClinic publicPhone(String publicPhone);

  AppointmentClinic additionalPublicPhones(Set<String>? additionalPublicPhones);

  AppointmentClinic publicEmail(String publicEmail);

  AppointmentClinic timezone(String timezone);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AppointmentClinic(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AppointmentClinic(...).copyWith(id: 12, name: "My name")
  /// ```
  AppointmentClinic call({
    int clinicId,
    String slug,
    String name,
    String nameAr,
    String location,
    String locationAr,
    String publicPhone,
    Set<String>? additionalPublicPhones,
    String publicEmail,
    String timezone,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAppointmentClinic.copyWith(...)` or call `instanceOfAppointmentClinic.copyWith.fieldName(value)` for a single field.
class _$AppointmentClinicCWProxyImpl implements _$AppointmentClinicCWProxy {
  const _$AppointmentClinicCWProxyImpl(this._value);

  final AppointmentClinic _value;

  @override
  AppointmentClinic clinicId(int clinicId) => call(clinicId: clinicId);

  @override
  AppointmentClinic slug(String slug) => call(slug: slug);

  @override
  AppointmentClinic name(String name) => call(name: name);

  @override
  AppointmentClinic nameAr(String nameAr) => call(nameAr: nameAr);

  @override
  AppointmentClinic location(String location) => call(location: location);

  @override
  AppointmentClinic locationAr(String locationAr) =>
      call(locationAr: locationAr);

  @override
  AppointmentClinic publicPhone(String publicPhone) =>
      call(publicPhone: publicPhone);

  @override
  AppointmentClinic additionalPublicPhones(
    Set<String>? additionalPublicPhones,
  ) => call(additionalPublicPhones: additionalPublicPhones);

  @override
  AppointmentClinic publicEmail(String publicEmail) =>
      call(publicEmail: publicEmail);

  @override
  AppointmentClinic timezone(String timezone) => call(timezone: timezone);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AppointmentClinic(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AppointmentClinic(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AppointmentClinic call({
    Object? clinicId = const $CopyWithPlaceholder(),
    Object? slug = const $CopyWithPlaceholder(),
    Object? name = const $CopyWithPlaceholder(),
    Object? nameAr = const $CopyWithPlaceholder(),
    Object? location = const $CopyWithPlaceholder(),
    Object? locationAr = const $CopyWithPlaceholder(),
    Object? publicPhone = const $CopyWithPlaceholder(),
    Object? additionalPublicPhones = const $CopyWithPlaceholder(),
    Object? publicEmail = const $CopyWithPlaceholder(),
    Object? timezone = const $CopyWithPlaceholder(),
  }) {
    return AppointmentClinic(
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
      location: location == const $CopyWithPlaceholder() || location == null
          ? _value.location
          // ignore: cast_nullable_to_non_nullable
          : location as String,
      locationAr:
          locationAr == const $CopyWithPlaceholder() || locationAr == null
          ? _value.locationAr
          // ignore: cast_nullable_to_non_nullable
          : locationAr as String,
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
      timezone: timezone == const $CopyWithPlaceholder() || timezone == null
          ? _value.timezone
          // ignore: cast_nullable_to_non_nullable
          : timezone as String,
    );
  }
}

extension $AppointmentClinicCopyWith on AppointmentClinic {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAppointmentClinic.copyWith(...)` or `instanceOfAppointmentClinic.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AppointmentClinicCWProxy get copyWith =>
      _$AppointmentClinicCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AppointmentClinic _$AppointmentClinicFromJson(Map<String, dynamic> json) =>
    $checkedCreate('AppointmentClinic', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'clinicId',
          'slug',
          'name',
          'nameAr',
          'location',
          'locationAr',
          'publicPhone',
          'publicEmail',
          'timezone',
        ],
      );
      final val = AppointmentClinic(
        clinicId: $checkedConvert('clinicId', (v) => (v as num).toInt()),
        slug: $checkedConvert('slug', (v) => v as String),
        name: $checkedConvert('name', (v) => v as String),
        nameAr: $checkedConvert('nameAr', (v) => v as String),
        location: $checkedConvert('location', (v) => v as String),
        locationAr: $checkedConvert('locationAr', (v) => v as String),
        publicPhone: $checkedConvert('publicPhone', (v) => v as String),
        additionalPublicPhones: $checkedConvert(
          'additionalPublicPhones',
          (v) => (v as List<dynamic>?)?.map((e) => e as String).toSet(),
        ),
        publicEmail: $checkedConvert('publicEmail', (v) => v as String),
        timezone: $checkedConvert('timezone', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$AppointmentClinicToJson(AppointmentClinic instance) =>
    <String, dynamic>{
      'clinicId': instance.clinicId,
      'slug': instance.slug,
      'name': instance.name,
      'nameAr': instance.nameAr,
      'location': instance.location,
      'locationAr': instance.locationAr,
      'publicPhone': instance.publicPhone,
      'additionalPublicPhones': ?instance.additionalPublicPhones?.toList(),
      'publicEmail': instance.publicEmail,
      'timezone': instance.timezone,
    };
