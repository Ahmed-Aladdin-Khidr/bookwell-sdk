// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'invitation_preview.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$InvitationPreviewCWProxy {
  InvitationPreview clinicId(int clinicId);

  InvitationPreview clinicName(String clinicName);

  InvitationPreview role(InvitationPreviewRoleEnum role);

  InvitationPreview expiresAt(int expiresAt);

  InvitationPreview status(InvitationPreviewStatusEnum status);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `InvitationPreview(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// InvitationPreview(...).copyWith(id: 12, name: "My name")
  /// ```
  InvitationPreview call({
    int clinicId,
    String clinicName,
    InvitationPreviewRoleEnum role,
    int expiresAt,
    InvitationPreviewStatusEnum status,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfInvitationPreview.copyWith(...)` or call `instanceOfInvitationPreview.copyWith.fieldName(value)` for a single field.
class _$InvitationPreviewCWProxyImpl implements _$InvitationPreviewCWProxy {
  const _$InvitationPreviewCWProxyImpl(this._value);

  final InvitationPreview _value;

  @override
  InvitationPreview clinicId(int clinicId) => call(clinicId: clinicId);

  @override
  InvitationPreview clinicName(String clinicName) =>
      call(clinicName: clinicName);

  @override
  InvitationPreview role(InvitationPreviewRoleEnum role) => call(role: role);

  @override
  InvitationPreview expiresAt(int expiresAt) => call(expiresAt: expiresAt);

  @override
  InvitationPreview status(InvitationPreviewStatusEnum status) =>
      call(status: status);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `InvitationPreview(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// InvitationPreview(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  InvitationPreview call({
    Object? clinicId = const $CopyWithPlaceholder(),
    Object? clinicName = const $CopyWithPlaceholder(),
    Object? role = const $CopyWithPlaceholder(),
    Object? expiresAt = const $CopyWithPlaceholder(),
    Object? status = const $CopyWithPlaceholder(),
  }) {
    return InvitationPreview(
      clinicId: clinicId == const $CopyWithPlaceholder() || clinicId == null
          ? _value.clinicId
          // ignore: cast_nullable_to_non_nullable
          : clinicId as int,
      clinicName:
          clinicName == const $CopyWithPlaceholder() || clinicName == null
          ? _value.clinicName
          // ignore: cast_nullable_to_non_nullable
          : clinicName as String,
      role: role == const $CopyWithPlaceholder() || role == null
          ? _value.role
          // ignore: cast_nullable_to_non_nullable
          : role as InvitationPreviewRoleEnum,
      expiresAt: expiresAt == const $CopyWithPlaceholder() || expiresAt == null
          ? _value.expiresAt
          // ignore: cast_nullable_to_non_nullable
          : expiresAt as int,
      status: status == const $CopyWithPlaceholder() || status == null
          ? _value.status
          // ignore: cast_nullable_to_non_nullable
          : status as InvitationPreviewStatusEnum,
    );
  }
}

extension $InvitationPreviewCopyWith on InvitationPreview {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfInvitationPreview.copyWith(...)` or `instanceOfInvitationPreview.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$InvitationPreviewCWProxy get copyWith =>
      _$InvitationPreviewCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

InvitationPreview _$InvitationPreviewFromJson(Map<String, dynamic> json) =>
    $checkedCreate('InvitationPreview', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'clinicId',
          'clinicName',
          'role',
          'expiresAt',
          'status',
        ],
      );
      final val = InvitationPreview(
        clinicId: $checkedConvert('clinicId', (v) => (v as num).toInt()),
        clinicName: $checkedConvert('clinicName', (v) => v as String),
        role: $checkedConvert(
          'role',
          (v) => $enumDecode(_$InvitationPreviewRoleEnumEnumMap, v),
        ),
        expiresAt: $checkedConvert('expiresAt', (v) => (v as num).toInt()),
        status: $checkedConvert(
          'status',
          (v) => $enumDecode(_$InvitationPreviewStatusEnumEnumMap, v),
        ),
      );
      return val;
    });

Map<String, dynamic> _$InvitationPreviewToJson(InvitationPreview instance) =>
    <String, dynamic>{
      'clinicId': instance.clinicId,
      'clinicName': instance.clinicName,
      'role': _$InvitationPreviewRoleEnumEnumMap[instance.role]!,
      'expiresAt': instance.expiresAt,
      'status': _$InvitationPreviewStatusEnumEnumMap[instance.status]!,
    };

const _$InvitationPreviewRoleEnumEnumMap = {
  InvitationPreviewRoleEnum.practitioner: 'practitioner',
  InvitationPreviewRoleEnum.receptionist: 'receptionist',
};

const _$InvitationPreviewStatusEnumEnumMap = {
  InvitationPreviewStatusEnum.pending: 'pending',
  InvitationPreviewStatusEnum.accepted: 'accepted',
};
