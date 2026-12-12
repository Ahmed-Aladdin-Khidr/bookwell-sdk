// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'staff_page.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$StaffPageCWProxy {
  StaffPage members(List<StaffMember> members);

  StaffPage nextAfter(int? nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `StaffPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// StaffPage(...).copyWith(id: 12, name: "My name")
  /// ```
  StaffPage call({List<StaffMember> members, int? nextAfter});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfStaffPage.copyWith(...)` or call `instanceOfStaffPage.copyWith.fieldName(value)` for a single field.
class _$StaffPageCWProxyImpl implements _$StaffPageCWProxy {
  const _$StaffPageCWProxyImpl(this._value);

  final StaffPage _value;

  @override
  StaffPage members(List<StaffMember> members) => call(members: members);

  @override
  StaffPage nextAfter(int? nextAfter) => call(nextAfter: nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `StaffPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// StaffPage(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  StaffPage call({
    Object? members = const $CopyWithPlaceholder(),
    Object? nextAfter = const $CopyWithPlaceholder(),
  }) {
    return StaffPage(
      members: members == const $CopyWithPlaceholder() || members == null
          ? _value.members
          // ignore: cast_nullable_to_non_nullable
          : members as List<StaffMember>,
      nextAfter: nextAfter == const $CopyWithPlaceholder()
          ? _value.nextAfter
          // ignore: cast_nullable_to_non_nullable
          : nextAfter as int?,
    );
  }
}

extension $StaffPageCopyWith on StaffPage {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfStaffPage.copyWith(...)` or `instanceOfStaffPage.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$StaffPageCWProxy get copyWith => _$StaffPageCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

StaffPage _$StaffPageFromJson(Map<String, dynamic> json) =>
    $checkedCreate('StaffPage', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['members', 'nextAfter']);
      final val = StaffPage(
        members: $checkedConvert(
          'members',
          (v) => (v as List<dynamic>)
              .map((e) => StaffMember.fromJson(e as Map<String, dynamic>))
              .toList(),
        ),
        nextAfter: $checkedConvert('nextAfter', (v) => (v as num?)?.toInt()),
      );
      return val;
    });

Map<String, dynamic> _$StaffPageToJson(StaffPage instance) => <String, dynamic>{
  'members': instance.members.map((e) => e.toJson()).toList(),
  'nextAfter': instance.nextAfter,
};
