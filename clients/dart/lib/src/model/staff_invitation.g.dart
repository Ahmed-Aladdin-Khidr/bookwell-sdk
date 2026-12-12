// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'staff_invitation.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$StaffInvitationCWProxy {
  StaffInvitation id(String id);

  StaffInvitation email(String email);

  StaffInvitation role(StaffInvitationRoleEnum role);

  StaffInvitation status(StaffInvitationStatusEnum status);

  StaffInvitation expiresAt(int expiresAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `StaffInvitation(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// StaffInvitation(...).copyWith(id: 12, name: "My name")
  /// ```
  StaffInvitation call({
    String id,
    String email,
    StaffInvitationRoleEnum role,
    StaffInvitationStatusEnum status,
    int expiresAt,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfStaffInvitation.copyWith(...)` or call `instanceOfStaffInvitation.copyWith.fieldName(value)` for a single field.
class _$StaffInvitationCWProxyImpl implements _$StaffInvitationCWProxy {
  const _$StaffInvitationCWProxyImpl(this._value);

  final StaffInvitation _value;

  @override
  StaffInvitation id(String id) => call(id: id);

  @override
  StaffInvitation email(String email) => call(email: email);

  @override
  StaffInvitation role(StaffInvitationRoleEnum role) => call(role: role);

  @override
  StaffInvitation status(StaffInvitationStatusEnum status) =>
      call(status: status);

  @override
  StaffInvitation expiresAt(int expiresAt) => call(expiresAt: expiresAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `StaffInvitation(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// StaffInvitation(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  StaffInvitation call({
    Object? id = const $CopyWithPlaceholder(),
    Object? email = const $CopyWithPlaceholder(),
    Object? role = const $CopyWithPlaceholder(),
    Object? status = const $CopyWithPlaceholder(),
    Object? expiresAt = const $CopyWithPlaceholder(),
  }) {
    return StaffInvitation(
      id: id == const $CopyWithPlaceholder() || id == null
          ? _value.id
          // ignore: cast_nullable_to_non_nullable
          : id as String,
      email: email == const $CopyWithPlaceholder() || email == null
          ? _value.email
          // ignore: cast_nullable_to_non_nullable
          : email as String,
      role: role == const $CopyWithPlaceholder() || role == null
          ? _value.role
          // ignore: cast_nullable_to_non_nullable
          : role as StaffInvitationRoleEnum,
      status: status == const $CopyWithPlaceholder() || status == null
          ? _value.status
          // ignore: cast_nullable_to_non_nullable
          : status as StaffInvitationStatusEnum,
      expiresAt: expiresAt == const $CopyWithPlaceholder() || expiresAt == null
          ? _value.expiresAt
          // ignore: cast_nullable_to_non_nullable
          : expiresAt as int,
    );
  }
}

extension $StaffInvitationCopyWith on StaffInvitation {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfStaffInvitation.copyWith(...)` or `instanceOfStaffInvitation.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$StaffInvitationCWProxy get copyWith => _$StaffInvitationCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

StaffInvitation _$StaffInvitationFromJson(Map<String, dynamic> json) =>
    $checkedCreate('StaffInvitation', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const ['id', 'email', 'role', 'status', 'expiresAt'],
      );
      final val = StaffInvitation(
        id: $checkedConvert('id', (v) => v as String),
        email: $checkedConvert('email', (v) => v as String),
        role: $checkedConvert(
          'role',
          (v) => $enumDecode(_$StaffInvitationRoleEnumEnumMap, v),
        ),
        status: $checkedConvert(
          'status',
          (v) => $enumDecode(_$StaffInvitationStatusEnumEnumMap, v),
        ),
        expiresAt: $checkedConvert('expiresAt', (v) => (v as num).toInt()),
      );
      return val;
    });

Map<String, dynamic> _$StaffInvitationToJson(StaffInvitation instance) =>
    <String, dynamic>{
      'id': instance.id,
      'email': instance.email,
      'role': _$StaffInvitationRoleEnumEnumMap[instance.role]!,
      'status': _$StaffInvitationStatusEnumEnumMap[instance.status]!,
      'expiresAt': instance.expiresAt,
    };

const _$StaffInvitationRoleEnumEnumMap = {
  StaffInvitationRoleEnum.practitioner: 'practitioner',
  StaffInvitationRoleEnum.receptionist: 'receptionist',
};

const _$StaffInvitationStatusEnumEnumMap = {
  StaffInvitationStatusEnum.pending: 'pending',
  StaffInvitationStatusEnum.accepted: 'accepted',
  StaffInvitationStatusEnum.revoked: 'revoked',
  StaffInvitationStatusEnum.expired: 'expired',
};
