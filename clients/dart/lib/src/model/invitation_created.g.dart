// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'invitation_created.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$InvitationCreatedCWProxy {
  InvitationCreated invitation(StaffInvitation invitation);

  InvitationCreated token(String token);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `InvitationCreated(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// InvitationCreated(...).copyWith(id: 12, name: "My name")
  /// ```
  InvitationCreated call({StaffInvitation invitation, String token});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfInvitationCreated.copyWith(...)` or call `instanceOfInvitationCreated.copyWith.fieldName(value)` for a single field.
class _$InvitationCreatedCWProxyImpl implements _$InvitationCreatedCWProxy {
  const _$InvitationCreatedCWProxyImpl(this._value);

  final InvitationCreated _value;

  @override
  InvitationCreated invitation(StaffInvitation invitation) =>
      call(invitation: invitation);

  @override
  InvitationCreated token(String token) => call(token: token);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `InvitationCreated(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// InvitationCreated(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  InvitationCreated call({
    Object? invitation = const $CopyWithPlaceholder(),
    Object? token = const $CopyWithPlaceholder(),
  }) {
    return InvitationCreated(
      invitation:
          invitation == const $CopyWithPlaceholder() || invitation == null
          ? _value.invitation
          // ignore: cast_nullable_to_non_nullable
          : invitation as StaffInvitation,
      token: token == const $CopyWithPlaceholder() || token == null
          ? _value.token
          // ignore: cast_nullable_to_non_nullable
          : token as String,
    );
  }
}

extension $InvitationCreatedCopyWith on InvitationCreated {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfInvitationCreated.copyWith(...)` or `instanceOfInvitationCreated.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$InvitationCreatedCWProxy get copyWith =>
      _$InvitationCreatedCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

InvitationCreated _$InvitationCreatedFromJson(Map<String, dynamic> json) =>
    $checkedCreate('InvitationCreated', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['invitation', 'token']);
      final val = InvitationCreated(
        invitation: $checkedConvert(
          'invitation',
          (v) => StaffInvitation.fromJson(v as Map<String, dynamic>),
        ),
        token: $checkedConvert('token', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$InvitationCreatedToJson(InvitationCreated instance) =>
    <String, dynamic>{
      'invitation': instance.invitation.toJson(),
      'token': instance.token,
    };
