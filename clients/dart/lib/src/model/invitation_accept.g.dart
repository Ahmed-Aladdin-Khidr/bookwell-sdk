// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'invitation_accept.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$InvitationAcceptCWProxy {
  InvitationAccept token(String token);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `InvitationAccept(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// InvitationAccept(...).copyWith(id: 12, name: "My name")
  /// ```
  InvitationAccept call({String token});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfInvitationAccept.copyWith(...)` or call `instanceOfInvitationAccept.copyWith.fieldName(value)` for a single field.
class _$InvitationAcceptCWProxyImpl implements _$InvitationAcceptCWProxy {
  const _$InvitationAcceptCWProxyImpl(this._value);

  final InvitationAccept _value;

  @override
  InvitationAccept token(String token) => call(token: token);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `InvitationAccept(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// InvitationAccept(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  InvitationAccept call({Object? token = const $CopyWithPlaceholder()}) {
    return InvitationAccept(
      token: token == const $CopyWithPlaceholder() || token == null
          ? _value.token
          // ignore: cast_nullable_to_non_nullable
          : token as String,
    );
  }
}

extension $InvitationAcceptCopyWith on InvitationAccept {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfInvitationAccept.copyWith(...)` or `instanceOfInvitationAccept.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$InvitationAcceptCWProxy get copyWith => _$InvitationAcceptCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

InvitationAccept _$InvitationAcceptFromJson(Map<String, dynamic> json) =>
    $checkedCreate('InvitationAccept', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['token']);
      final val = InvitationAccept(
        token: $checkedConvert('token', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$InvitationAcceptToJson(InvitationAccept instance) =>
    <String, dynamic>{'token': instance.token};
