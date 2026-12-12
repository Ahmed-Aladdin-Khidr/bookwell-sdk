// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'platform_access.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PlatformAccessCWProxy {
  PlatformAccess role(PlatformAccessRoleEnum role);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformAccess(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformAccess(...).copyWith(id: 12, name: "My name")
  /// ```
  PlatformAccess call({PlatformAccessRoleEnum role});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPlatformAccess.copyWith(...)` or call `instanceOfPlatformAccess.copyWith.fieldName(value)` for a single field.
class _$PlatformAccessCWProxyImpl implements _$PlatformAccessCWProxy {
  const _$PlatformAccessCWProxyImpl(this._value);

  final PlatformAccess _value;

  @override
  PlatformAccess role(PlatformAccessRoleEnum role) => call(role: role);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformAccess(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformAccess(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PlatformAccess call({Object? role = const $CopyWithPlaceholder()}) {
    return PlatformAccess(
      role: role == const $CopyWithPlaceholder() || role == null
          ? _value.role
          // ignore: cast_nullable_to_non_nullable
          : role as PlatformAccessRoleEnum,
    );
  }
}

extension $PlatformAccessCopyWith on PlatformAccess {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPlatformAccess.copyWith(...)` or `instanceOfPlatformAccess.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PlatformAccessCWProxy get copyWith => _$PlatformAccessCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PlatformAccess _$PlatformAccessFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PlatformAccess', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['role']);
      final val = PlatformAccess(
        role: $checkedConvert(
          'role',
          (v) => $enumDecode(_$PlatformAccessRoleEnumEnumMap, v),
        ),
      );
      return val;
    });

Map<String, dynamic> _$PlatformAccessToJson(PlatformAccess instance) =>
    <String, dynamic>{'role': _$PlatformAccessRoleEnumEnumMap[instance.role]!};

const _$PlatformAccessRoleEnumEnumMap = {
  PlatformAccessRoleEnum.platformAdmin: 'platform_admin',
};
