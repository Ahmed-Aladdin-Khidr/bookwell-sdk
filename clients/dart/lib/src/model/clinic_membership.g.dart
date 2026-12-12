// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'clinic_membership.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ClinicMembershipCWProxy {
  ClinicMembership clinicId(int clinicId);

  ClinicMembership name(String name);

  ClinicMembership slug(String slug);

  ClinicMembership timezone(String timezone);

  ClinicMembership role(ClinicMembershipRoleEnum role);

  ClinicMembership isOwner(bool isOwner);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicMembership(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicMembership(...).copyWith(id: 12, name: "My name")
  /// ```
  ClinicMembership call({
    int clinicId,
    String name,
    String slug,
    String timezone,
    ClinicMembershipRoleEnum role,
    bool isOwner,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfClinicMembership.copyWith(...)` or call `instanceOfClinicMembership.copyWith.fieldName(value)` for a single field.
class _$ClinicMembershipCWProxyImpl implements _$ClinicMembershipCWProxy {
  const _$ClinicMembershipCWProxyImpl(this._value);

  final ClinicMembership _value;

  @override
  ClinicMembership clinicId(int clinicId) => call(clinicId: clinicId);

  @override
  ClinicMembership name(String name) => call(name: name);

  @override
  ClinicMembership slug(String slug) => call(slug: slug);

  @override
  ClinicMembership timezone(String timezone) => call(timezone: timezone);

  @override
  ClinicMembership role(ClinicMembershipRoleEnum role) => call(role: role);

  @override
  ClinicMembership isOwner(bool isOwner) => call(isOwner: isOwner);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicMembership(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicMembership(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ClinicMembership call({
    Object? clinicId = const $CopyWithPlaceholder(),
    Object? name = const $CopyWithPlaceholder(),
    Object? slug = const $CopyWithPlaceholder(),
    Object? timezone = const $CopyWithPlaceholder(),
    Object? role = const $CopyWithPlaceholder(),
    Object? isOwner = const $CopyWithPlaceholder(),
  }) {
    return ClinicMembership(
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
      role: role == const $CopyWithPlaceholder() || role == null
          ? _value.role
          // ignore: cast_nullable_to_non_nullable
          : role as ClinicMembershipRoleEnum,
      isOwner: isOwner == const $CopyWithPlaceholder() || isOwner == null
          ? _value.isOwner
          // ignore: cast_nullable_to_non_nullable
          : isOwner as bool,
    );
  }
}

extension $ClinicMembershipCopyWith on ClinicMembership {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfClinicMembership.copyWith(...)` or `instanceOfClinicMembership.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ClinicMembershipCWProxy get copyWith => _$ClinicMembershipCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ClinicMembership _$ClinicMembershipFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ClinicMembership', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'clinicId',
          'name',
          'slug',
          'timezone',
          'role',
          'isOwner',
        ],
      );
      final val = ClinicMembership(
        clinicId: $checkedConvert('clinicId', (v) => (v as num).toInt()),
        name: $checkedConvert('name', (v) => v as String),
        slug: $checkedConvert('slug', (v) => v as String),
        timezone: $checkedConvert('timezone', (v) => v as String),
        role: $checkedConvert(
          'role',
          (v) => $enumDecode(_$ClinicMembershipRoleEnumEnumMap, v),
        ),
        isOwner: $checkedConvert('isOwner', (v) => v as bool),
      );
      return val;
    });

Map<String, dynamic> _$ClinicMembershipToJson(ClinicMembership instance) =>
    <String, dynamic>{
      'clinicId': instance.clinicId,
      'name': instance.name,
      'slug': instance.slug,
      'timezone': instance.timezone,
      'role': _$ClinicMembershipRoleEnumEnumMap[instance.role]!,
      'isOwner': instance.isOwner,
    };

const _$ClinicMembershipRoleEnumEnumMap = {
  ClinicMembershipRoleEnum.practitioner: 'practitioner',
  ClinicMembershipRoleEnum.dentist: 'dentist',
  ClinicMembershipRoleEnum.receptionist: 'receptionist',
  ClinicMembershipRoleEnum.patient: 'patient',
};
