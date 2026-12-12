// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'staff_member.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$StaffMemberCWProxy {
  StaffMember accountId(int accountId);

  StaffMember name(String name);

  StaffMember email(String email);

  StaffMember role(StaffMemberRoleEnum role);

  StaffMember isOwner(bool isOwner);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `StaffMember(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// StaffMember(...).copyWith(id: 12, name: "My name")
  /// ```
  StaffMember call({
    int accountId,
    String name,
    String email,
    StaffMemberRoleEnum role,
    bool isOwner,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfStaffMember.copyWith(...)` or call `instanceOfStaffMember.copyWith.fieldName(value)` for a single field.
class _$StaffMemberCWProxyImpl implements _$StaffMemberCWProxy {
  const _$StaffMemberCWProxyImpl(this._value);

  final StaffMember _value;

  @override
  StaffMember accountId(int accountId) => call(accountId: accountId);

  @override
  StaffMember name(String name) => call(name: name);

  @override
  StaffMember email(String email) => call(email: email);

  @override
  StaffMember role(StaffMemberRoleEnum role) => call(role: role);

  @override
  StaffMember isOwner(bool isOwner) => call(isOwner: isOwner);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `StaffMember(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// StaffMember(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  StaffMember call({
    Object? accountId = const $CopyWithPlaceholder(),
    Object? name = const $CopyWithPlaceholder(),
    Object? email = const $CopyWithPlaceholder(),
    Object? role = const $CopyWithPlaceholder(),
    Object? isOwner = const $CopyWithPlaceholder(),
  }) {
    return StaffMember(
      accountId: accountId == const $CopyWithPlaceholder() || accountId == null
          ? _value.accountId
          // ignore: cast_nullable_to_non_nullable
          : accountId as int,
      name: name == const $CopyWithPlaceholder() || name == null
          ? _value.name
          // ignore: cast_nullable_to_non_nullable
          : name as String,
      email: email == const $CopyWithPlaceholder() || email == null
          ? _value.email
          // ignore: cast_nullable_to_non_nullable
          : email as String,
      role: role == const $CopyWithPlaceholder() || role == null
          ? _value.role
          // ignore: cast_nullable_to_non_nullable
          : role as StaffMemberRoleEnum,
      isOwner: isOwner == const $CopyWithPlaceholder() || isOwner == null
          ? _value.isOwner
          // ignore: cast_nullable_to_non_nullable
          : isOwner as bool,
    );
  }
}

extension $StaffMemberCopyWith on StaffMember {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfStaffMember.copyWith(...)` or `instanceOfStaffMember.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$StaffMemberCWProxy get copyWith => _$StaffMemberCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

StaffMember _$StaffMemberFromJson(Map<String, dynamic> json) =>
    $checkedCreate('StaffMember', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const ['accountId', 'name', 'email', 'role', 'isOwner'],
      );
      final val = StaffMember(
        accountId: $checkedConvert('accountId', (v) => (v as num).toInt()),
        name: $checkedConvert('name', (v) => v as String),
        email: $checkedConvert('email', (v) => v as String),
        role: $checkedConvert(
          'role',
          (v) => $enumDecode(_$StaffMemberRoleEnumEnumMap, v),
        ),
        isOwner: $checkedConvert('isOwner', (v) => v as bool),
      );
      return val;
    });

Map<String, dynamic> _$StaffMemberToJson(StaffMember instance) =>
    <String, dynamic>{
      'accountId': instance.accountId,
      'name': instance.name,
      'email': instance.email,
      'role': _$StaffMemberRoleEnumEnumMap[instance.role]!,
      'isOwner': instance.isOwner,
    };

const _$StaffMemberRoleEnumEnumMap = {
  StaffMemberRoleEnum.practitioner: 'practitioner',
  StaffMemberRoleEnum.dentist: 'dentist',
  StaffMemberRoleEnum.receptionist: 'receptionist',
};
