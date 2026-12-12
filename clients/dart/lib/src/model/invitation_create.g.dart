// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'invitation_create.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$InvitationCreateCWProxy {
  InvitationCreate email(String email);

  InvitationCreate role(InvitationCreateRoleEnum role);

  InvitationCreate requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `InvitationCreate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// InvitationCreate(...).copyWith(id: 12, name: "My name")
  /// ```
  InvitationCreate call({
    String email,
    InvitationCreateRoleEnum role,
    String requestId,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfInvitationCreate.copyWith(...)` or call `instanceOfInvitationCreate.copyWith.fieldName(value)` for a single field.
class _$InvitationCreateCWProxyImpl implements _$InvitationCreateCWProxy {
  const _$InvitationCreateCWProxyImpl(this._value);

  final InvitationCreate _value;

  @override
  InvitationCreate email(String email) => call(email: email);

  @override
  InvitationCreate role(InvitationCreateRoleEnum role) => call(role: role);

  @override
  InvitationCreate requestId(String requestId) => call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `InvitationCreate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// InvitationCreate(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  InvitationCreate call({
    Object? email = const $CopyWithPlaceholder(),
    Object? role = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return InvitationCreate(
      email: email == const $CopyWithPlaceholder() || email == null
          ? _value.email
          // ignore: cast_nullable_to_non_nullable
          : email as String,
      role: role == const $CopyWithPlaceholder() || role == null
          ? _value.role
          // ignore: cast_nullable_to_non_nullable
          : role as InvitationCreateRoleEnum,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
    );
  }
}

extension $InvitationCreateCopyWith on InvitationCreate {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfInvitationCreate.copyWith(...)` or `instanceOfInvitationCreate.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$InvitationCreateCWProxy get copyWith => _$InvitationCreateCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

InvitationCreate _$InvitationCreateFromJson(Map<String, dynamic> json) =>
    $checkedCreate('InvitationCreate', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['email', 'role', 'requestId']);
      final val = InvitationCreate(
        email: $checkedConvert('email', (v) => v as String),
        role: $checkedConvert(
          'role',
          (v) => $enumDecode(_$InvitationCreateRoleEnumEnumMap, v),
        ),
        requestId: $checkedConvert('requestId', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$InvitationCreateToJson(InvitationCreate instance) =>
    <String, dynamic>{
      'email': instance.email,
      'role': _$InvitationCreateRoleEnumEnumMap[instance.role]!,
      'requestId': instance.requestId,
    };

const _$InvitationCreateRoleEnumEnumMap = {
  InvitationCreateRoleEnum.practitioner: 'practitioner',
  InvitationCreateRoleEnum.receptionist: 'receptionist',
};
