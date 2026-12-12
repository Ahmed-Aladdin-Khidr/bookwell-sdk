// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'platform_audit_entry.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PlatformAuditEntryCWProxy {
  PlatformAuditEntry id(int id);

  PlatformAuditEntry clinicId(int clinicId);

  PlatformAuditEntry actorKey(String actorKey);

  PlatformAuditEntry status(PlatformAuditEntryStatusEnum status);

  PlatformAuditEntry reason(PlatformAuditEntryReasonEnum reason);

  PlatformAuditEntry version(int version);

  PlatformAuditEntry occurredAt(int occurredAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformAuditEntry(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformAuditEntry(...).copyWith(id: 12, name: "My name")
  /// ```
  PlatformAuditEntry call({
    int id,
    int clinicId,
    String actorKey,
    PlatformAuditEntryStatusEnum status,
    PlatformAuditEntryReasonEnum reason,
    int version,
    int occurredAt,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPlatformAuditEntry.copyWith(...)` or call `instanceOfPlatformAuditEntry.copyWith.fieldName(value)` for a single field.
class _$PlatformAuditEntryCWProxyImpl implements _$PlatformAuditEntryCWProxy {
  const _$PlatformAuditEntryCWProxyImpl(this._value);

  final PlatformAuditEntry _value;

  @override
  PlatformAuditEntry id(int id) => call(id: id);

  @override
  PlatformAuditEntry clinicId(int clinicId) => call(clinicId: clinicId);

  @override
  PlatformAuditEntry actorKey(String actorKey) => call(actorKey: actorKey);

  @override
  PlatformAuditEntry status(PlatformAuditEntryStatusEnum status) =>
      call(status: status);

  @override
  PlatformAuditEntry reason(PlatformAuditEntryReasonEnum reason) =>
      call(reason: reason);

  @override
  PlatformAuditEntry version(int version) => call(version: version);

  @override
  PlatformAuditEntry occurredAt(int occurredAt) => call(occurredAt: occurredAt);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformAuditEntry(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformAuditEntry(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PlatformAuditEntry call({
    Object? id = const $CopyWithPlaceholder(),
    Object? clinicId = const $CopyWithPlaceholder(),
    Object? actorKey = const $CopyWithPlaceholder(),
    Object? status = const $CopyWithPlaceholder(),
    Object? reason = const $CopyWithPlaceholder(),
    Object? version = const $CopyWithPlaceholder(),
    Object? occurredAt = const $CopyWithPlaceholder(),
  }) {
    return PlatformAuditEntry(
      id: id == const $CopyWithPlaceholder() || id == null
          ? _value.id
          // ignore: cast_nullable_to_non_nullable
          : id as int,
      clinicId: clinicId == const $CopyWithPlaceholder() || clinicId == null
          ? _value.clinicId
          // ignore: cast_nullable_to_non_nullable
          : clinicId as int,
      actorKey: actorKey == const $CopyWithPlaceholder() || actorKey == null
          ? _value.actorKey
          // ignore: cast_nullable_to_non_nullable
          : actorKey as String,
      status: status == const $CopyWithPlaceholder() || status == null
          ? _value.status
          // ignore: cast_nullable_to_non_nullable
          : status as PlatformAuditEntryStatusEnum,
      reason: reason == const $CopyWithPlaceholder() || reason == null
          ? _value.reason
          // ignore: cast_nullable_to_non_nullable
          : reason as PlatformAuditEntryReasonEnum,
      version: version == const $CopyWithPlaceholder() || version == null
          ? _value.version
          // ignore: cast_nullable_to_non_nullable
          : version as int,
      occurredAt:
          occurredAt == const $CopyWithPlaceholder() || occurredAt == null
          ? _value.occurredAt
          // ignore: cast_nullable_to_non_nullable
          : occurredAt as int,
    );
  }
}

extension $PlatformAuditEntryCopyWith on PlatformAuditEntry {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPlatformAuditEntry.copyWith(...)` or `instanceOfPlatformAuditEntry.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PlatformAuditEntryCWProxy get copyWith =>
      _$PlatformAuditEntryCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PlatformAuditEntry _$PlatformAuditEntryFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PlatformAuditEntry', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'id',
          'clinicId',
          'actorKey',
          'status',
          'reason',
          'version',
          'occurredAt',
        ],
      );
      final val = PlatformAuditEntry(
        id: $checkedConvert('id', (v) => (v as num).toInt()),
        clinicId: $checkedConvert('clinicId', (v) => (v as num).toInt()),
        actorKey: $checkedConvert('actorKey', (v) => v as String),
        status: $checkedConvert(
          'status',
          (v) => $enumDecode(_$PlatformAuditEntryStatusEnumEnumMap, v),
        ),
        reason: $checkedConvert(
          'reason',
          (v) => $enumDecode(_$PlatformAuditEntryReasonEnumEnumMap, v),
        ),
        version: $checkedConvert('version', (v) => (v as num).toInt()),
        occurredAt: $checkedConvert('occurredAt', (v) => (v as num).toInt()),
      );
      return val;
    });

Map<String, dynamic> _$PlatformAuditEntryToJson(PlatformAuditEntry instance) =>
    <String, dynamic>{
      'id': instance.id,
      'clinicId': instance.clinicId,
      'actorKey': instance.actorKey,
      'status': _$PlatformAuditEntryStatusEnumEnumMap[instance.status]!,
      'reason': _$PlatformAuditEntryReasonEnumEnumMap[instance.reason]!,
      'version': instance.version,
      'occurredAt': instance.occurredAt,
    };

const _$PlatformAuditEntryStatusEnumEnumMap = {
  PlatformAuditEntryStatusEnum.active: 'active',
  PlatformAuditEntryStatusEnum.paused: 'paused',
};

const _$PlatformAuditEntryReasonEnumEnumMap = {
  PlatformAuditEntryReasonEnum.qualityReview: 'quality_review',
  PlatformAuditEntryReasonEnum.ownerRequest: 'owner_request',
  PlatformAuditEntryReasonEnum.securityReview: 'security_review',
  PlatformAuditEntryReasonEnum.resolved: 'resolved',
};
