// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'public_clinic.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PublicClinicCWProxy {
  PublicClinic clinicId(int clinicId);

  PublicClinic slug(String slug);

  PublicClinic timezone(String timezone);

  PublicClinic profile(DirectoryProfile profile);

  PublicClinic queuePolicy(PublicClinicQueuePolicyEnum? queuePolicy);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PublicClinic(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PublicClinic(...).copyWith(id: 12, name: "My name")
  /// ```
  PublicClinic call({
    int clinicId,
    String slug,
    String timezone,
    DirectoryProfile profile,
    PublicClinicQueuePolicyEnum? queuePolicy,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPublicClinic.copyWith(...)` or call `instanceOfPublicClinic.copyWith.fieldName(value)` for a single field.
class _$PublicClinicCWProxyImpl implements _$PublicClinicCWProxy {
  const _$PublicClinicCWProxyImpl(this._value);

  final PublicClinic _value;

  @override
  PublicClinic clinicId(int clinicId) => call(clinicId: clinicId);

  @override
  PublicClinic slug(String slug) => call(slug: slug);

  @override
  PublicClinic timezone(String timezone) => call(timezone: timezone);

  @override
  PublicClinic profile(DirectoryProfile profile) => call(profile: profile);

  @override
  PublicClinic queuePolicy(PublicClinicQueuePolicyEnum? queuePolicy) =>
      call(queuePolicy: queuePolicy);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PublicClinic(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PublicClinic(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PublicClinic call({
    Object? clinicId = const $CopyWithPlaceholder(),
    Object? slug = const $CopyWithPlaceholder(),
    Object? timezone = const $CopyWithPlaceholder(),
    Object? profile = const $CopyWithPlaceholder(),
    Object? queuePolicy = const $CopyWithPlaceholder(),
  }) {
    return PublicClinic(
      clinicId: clinicId == const $CopyWithPlaceholder() || clinicId == null
          ? _value.clinicId
          // ignore: cast_nullable_to_non_nullable
          : clinicId as int,
      slug: slug == const $CopyWithPlaceholder() || slug == null
          ? _value.slug
          // ignore: cast_nullable_to_non_nullable
          : slug as String,
      timezone: timezone == const $CopyWithPlaceholder() || timezone == null
          ? _value.timezone
          // ignore: cast_nullable_to_non_nullable
          : timezone as String,
      profile: profile == const $CopyWithPlaceholder() || profile == null
          ? _value.profile
          // ignore: cast_nullable_to_non_nullable
          : profile as DirectoryProfile,
      queuePolicy: queuePolicy == const $CopyWithPlaceholder()
          ? _value.queuePolicy
          // ignore: cast_nullable_to_non_nullable
          : queuePolicy as PublicClinicQueuePolicyEnum?,
    );
  }
}

extension $PublicClinicCopyWith on PublicClinic {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPublicClinic.copyWith(...)` or `instanceOfPublicClinic.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PublicClinicCWProxy get copyWith => _$PublicClinicCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PublicClinic _$PublicClinicFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PublicClinic', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const ['clinicId', 'slug', 'timezone', 'profile'],
      );
      final val = PublicClinic(
        clinicId: $checkedConvert('clinicId', (v) => (v as num).toInt()),
        slug: $checkedConvert('slug', (v) => v as String),
        timezone: $checkedConvert('timezone', (v) => v as String),
        profile: $checkedConvert(
          'profile',
          (v) => DirectoryProfile.fromJson(v as Map<String, dynamic>),
        ),
        queuePolicy: $checkedConvert(
          'queuePolicy',
          (v) => $enumDecodeNullable(_$PublicClinicQueuePolicyEnumEnumMap, v),
        ),
      );
      return val;
    });

Map<String, dynamic> _$PublicClinicToJson(
  PublicClinic instance,
) => <String, dynamic>{
  'clinicId': instance.clinicId,
  'slug': instance.slug,
  'timezone': instance.timezone,
  'profile': instance.profile.toJson(),
  'queuePolicy': ?_$PublicClinicQueuePolicyEnumEnumMap[instance.queuePolicy],
};

const _$PublicClinicQueuePolicyEnumEnumMap = {
  PublicClinicQueuePolicyEnum.arrival: 'arrival',
  PublicClinicQueuePolicyEnum.managed: 'managed',
};
