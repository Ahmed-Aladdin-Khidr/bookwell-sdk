// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'platform_clinic.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PlatformClinicCWProxy {
  PlatformClinic clinicId(int clinicId);

  PlatformClinic name(String name);

  PlatformClinic slug(String slug);

  PlatformClinic timezone(String timezone);

  PlatformClinic published(bool published);

  PlatformClinic moderationStatus(
    PlatformClinicModerationStatusEnum moderationStatus,
  );

  PlatformClinic moderationVersion(int moderationVersion);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformClinic(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformClinic(...).copyWith(id: 12, name: "My name")
  /// ```
  PlatformClinic call({
    int clinicId,
    String name,
    String slug,
    String timezone,
    bool published,
    PlatformClinicModerationStatusEnum moderationStatus,
    int moderationVersion,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPlatformClinic.copyWith(...)` or call `instanceOfPlatformClinic.copyWith.fieldName(value)` for a single field.
class _$PlatformClinicCWProxyImpl implements _$PlatformClinicCWProxy {
  const _$PlatformClinicCWProxyImpl(this._value);

  final PlatformClinic _value;

  @override
  PlatformClinic clinicId(int clinicId) => call(clinicId: clinicId);

  @override
  PlatformClinic name(String name) => call(name: name);

  @override
  PlatformClinic slug(String slug) => call(slug: slug);

  @override
  PlatformClinic timezone(String timezone) => call(timezone: timezone);

  @override
  PlatformClinic published(bool published) => call(published: published);

  @override
  PlatformClinic moderationStatus(
    PlatformClinicModerationStatusEnum moderationStatus,
  ) => call(moderationStatus: moderationStatus);

  @override
  PlatformClinic moderationVersion(int moderationVersion) =>
      call(moderationVersion: moderationVersion);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformClinic(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformClinic(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PlatformClinic call({
    Object? clinicId = const $CopyWithPlaceholder(),
    Object? name = const $CopyWithPlaceholder(),
    Object? slug = const $CopyWithPlaceholder(),
    Object? timezone = const $CopyWithPlaceholder(),
    Object? published = const $CopyWithPlaceholder(),
    Object? moderationStatus = const $CopyWithPlaceholder(),
    Object? moderationVersion = const $CopyWithPlaceholder(),
  }) {
    return PlatformClinic(
      clinicId: clinicId == const $CopyWithPlaceholder() || clinicId == null
          ? _value.clinicId
          // ignore: cast_nullable_to_non_nullable
          : clinicId as int,
      name: name == const $CopyWithPlaceholder() || name == null
          ? _value.name
          // ignore: cast_nullable_to_non_nullable
          : name as String,
      slug: slug == const $CopyWithPlaceholder() || slug == null
          ? _value.slug
          // ignore: cast_nullable_to_non_nullable
          : slug as String,
      timezone: timezone == const $CopyWithPlaceholder() || timezone == null
          ? _value.timezone
          // ignore: cast_nullable_to_non_nullable
          : timezone as String,
      published: published == const $CopyWithPlaceholder() || published == null
          ? _value.published
          // ignore: cast_nullable_to_non_nullable
          : published as bool,
      moderationStatus:
          moderationStatus == const $CopyWithPlaceholder() ||
              moderationStatus == null
          ? _value.moderationStatus
          // ignore: cast_nullable_to_non_nullable
          : moderationStatus as PlatformClinicModerationStatusEnum,
      moderationVersion:
          moderationVersion == const $CopyWithPlaceholder() ||
              moderationVersion == null
          ? _value.moderationVersion
          // ignore: cast_nullable_to_non_nullable
          : moderationVersion as int,
    );
  }
}

extension $PlatformClinicCopyWith on PlatformClinic {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPlatformClinic.copyWith(...)` or `instanceOfPlatformClinic.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PlatformClinicCWProxy get copyWith => _$PlatformClinicCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PlatformClinic _$PlatformClinicFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PlatformClinic', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'clinicId',
          'name',
          'slug',
          'timezone',
          'published',
          'moderationStatus',
          'moderationVersion',
        ],
      );
      final val = PlatformClinic(
        clinicId: $checkedConvert('clinicId', (v) => (v as num).toInt()),
        name: $checkedConvert('name', (v) => v as String),
        slug: $checkedConvert('slug', (v) => v as String),
        timezone: $checkedConvert('timezone', (v) => v as String),
        published: $checkedConvert('published', (v) => v as bool),
        moderationStatus: $checkedConvert(
          'moderationStatus',
          (v) => $enumDecode(_$PlatformClinicModerationStatusEnumEnumMap, v),
        ),
        moderationVersion: $checkedConvert(
          'moderationVersion',
          (v) => (v as num).toInt(),
        ),
      );
      return val;
    });

Map<String, dynamic> _$PlatformClinicToJson(
  PlatformClinic instance,
) => <String, dynamic>{
  'clinicId': instance.clinicId,
  'name': instance.name,
  'slug': instance.slug,
  'timezone': instance.timezone,
  'published': instance.published,
  'moderationStatus':
      _$PlatformClinicModerationStatusEnumEnumMap[instance.moderationStatus]!,
  'moderationVersion': instance.moderationVersion,
};

const _$PlatformClinicModerationStatusEnumEnumMap = {
  PlatformClinicModerationStatusEnum.active: 'active',
  PlatformClinicModerationStatusEnum.paused: 'paused',
};
