// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'invitations_page.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$InvitationsPageCWProxy {
  InvitationsPage invitations(List<StaffInvitation> invitations);

  InvitationsPage nextAfter(String? nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `InvitationsPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// InvitationsPage(...).copyWith(id: 12, name: "My name")
  /// ```
  InvitationsPage call({List<StaffInvitation> invitations, String? nextAfter});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfInvitationsPage.copyWith(...)` or call `instanceOfInvitationsPage.copyWith.fieldName(value)` for a single field.
class _$InvitationsPageCWProxyImpl implements _$InvitationsPageCWProxy {
  const _$InvitationsPageCWProxyImpl(this._value);

  final InvitationsPage _value;

  @override
  InvitationsPage invitations(List<StaffInvitation> invitations) =>
      call(invitations: invitations);

  @override
  InvitationsPage nextAfter(String? nextAfter) => call(nextAfter: nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `InvitationsPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// InvitationsPage(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  InvitationsPage call({
    Object? invitations = const $CopyWithPlaceholder(),
    Object? nextAfter = const $CopyWithPlaceholder(),
  }) {
    return InvitationsPage(
      invitations:
          invitations == const $CopyWithPlaceholder() || invitations == null
          ? _value.invitations
          // ignore: cast_nullable_to_non_nullable
          : invitations as List<StaffInvitation>,
      nextAfter: nextAfter == const $CopyWithPlaceholder()
          ? _value.nextAfter
          // ignore: cast_nullable_to_non_nullable
          : nextAfter as String?,
    );
  }
}

extension $InvitationsPageCopyWith on InvitationsPage {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfInvitationsPage.copyWith(...)` or `instanceOfInvitationsPage.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$InvitationsPageCWProxy get copyWith => _$InvitationsPageCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

InvitationsPage _$InvitationsPageFromJson(Map<String, dynamic> json) =>
    $checkedCreate('InvitationsPage', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['invitations', 'nextAfter']);
      final val = InvitationsPage(
        invitations: $checkedConvert(
          'invitations',
          (v) => (v as List<dynamic>)
              .map((e) => StaffInvitation.fromJson(e as Map<String, dynamic>))
              .toList(),
        ),
        nextAfter: $checkedConvert('nextAfter', (v) => v as String?),
      );
      return val;
    });

Map<String, dynamic> _$InvitationsPageToJson(InvitationsPage instance) =>
    <String, dynamic>{
      'invitations': instance.invitations.map((e) => e.toJson()).toList(),
      'nextAfter': instance.nextAfter,
    };
