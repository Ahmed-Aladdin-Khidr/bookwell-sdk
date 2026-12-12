// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'platform_moderation_update.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PlatformModerationUpdateCWProxy {
  PlatformModerationUpdate status(PlatformModerationUpdateStatusEnum status);

  PlatformModerationUpdate reason(PlatformModerationUpdateReasonEnum reason);

  PlatformModerationUpdate expectedVersion(int expectedVersion);

  PlatformModerationUpdate requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformModerationUpdate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformModerationUpdate(...).copyWith(id: 12, name: "My name")
  /// ```
  PlatformModerationUpdate call({
    PlatformModerationUpdateStatusEnum status,
    PlatformModerationUpdateReasonEnum reason,
    int expectedVersion,
    String requestId,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPlatformModerationUpdate.copyWith(...)` or call `instanceOfPlatformModerationUpdate.copyWith.fieldName(value)` for a single field.
class _$PlatformModerationUpdateCWProxyImpl
    implements _$PlatformModerationUpdateCWProxy {
  const _$PlatformModerationUpdateCWProxyImpl(this._value);

  final PlatformModerationUpdate _value;

  @override
  PlatformModerationUpdate status(PlatformModerationUpdateStatusEnum status) =>
      call(status: status);

  @override
  PlatformModerationUpdate reason(PlatformModerationUpdateReasonEnum reason) =>
      call(reason: reason);

  @override
  PlatformModerationUpdate expectedVersion(int expectedVersion) =>
      call(expectedVersion: expectedVersion);

  @override
  PlatformModerationUpdate requestId(String requestId) =>
      call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformModerationUpdate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformModerationUpdate(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PlatformModerationUpdate call({
    Object? status = const $CopyWithPlaceholder(),
    Object? reason = const $CopyWithPlaceholder(),
    Object? expectedVersion = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return PlatformModerationUpdate(
      status: status == const $CopyWithPlaceholder() || status == null
          ? _value.status
          // ignore: cast_nullable_to_non_nullable
          : status as PlatformModerationUpdateStatusEnum,
      reason: reason == const $CopyWithPlaceholder() || reason == null
          ? _value.reason
          // ignore: cast_nullable_to_non_nullable
          : reason as PlatformModerationUpdateReasonEnum,
      expectedVersion:
          expectedVersion == const $CopyWithPlaceholder() ||
              expectedVersion == null
          ? _value.expectedVersion
          // ignore: cast_nullable_to_non_nullable
          : expectedVersion as int,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
    );
  }
}

extension $PlatformModerationUpdateCopyWith on PlatformModerationUpdate {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPlatformModerationUpdate.copyWith(...)` or `instanceOfPlatformModerationUpdate.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PlatformModerationUpdateCWProxy get copyWith =>
      _$PlatformModerationUpdateCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PlatformModerationUpdate _$PlatformModerationUpdateFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('PlatformModerationUpdate', json, ($checkedConvert) {
  $checkKeys(
    json,
    requiredKeys: const ['status', 'reason', 'expectedVersion', 'requestId'],
  );
  final val = PlatformModerationUpdate(
    status: $checkedConvert(
      'status',
      (v) => $enumDecode(_$PlatformModerationUpdateStatusEnumEnumMap, v),
    ),
    reason: $checkedConvert(
      'reason',
      (v) => $enumDecode(_$PlatformModerationUpdateReasonEnumEnumMap, v),
    ),
    expectedVersion: $checkedConvert(
      'expectedVersion',
      (v) => (v as num).toInt(),
    ),
    requestId: $checkedConvert('requestId', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$PlatformModerationUpdateToJson(
  PlatformModerationUpdate instance,
) => <String, dynamic>{
  'status': _$PlatformModerationUpdateStatusEnumEnumMap[instance.status]!,
  'reason': _$PlatformModerationUpdateReasonEnumEnumMap[instance.reason]!,
  'expectedVersion': instance.expectedVersion,
  'requestId': instance.requestId,
};

const _$PlatformModerationUpdateStatusEnumEnumMap = {
  PlatformModerationUpdateStatusEnum.active: 'active',
  PlatformModerationUpdateStatusEnum.paused: 'paused',
};

const _$PlatformModerationUpdateReasonEnumEnumMap = {
  PlatformModerationUpdateReasonEnum.qualityReview: 'quality_review',
  PlatformModerationUpdateReasonEnum.ownerRequest: 'owner_request',
  PlatformModerationUpdateReasonEnum.securityReview: 'security_review',
  PlatformModerationUpdateReasonEnum.resolved: 'resolved',
};
