// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'clinic_queue_update.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ClinicQueueUpdateCWProxy {
  ClinicQueueUpdate policy(ClinicQueueUpdatePolicyEnum policy);

  ClinicQueueUpdate expectedRevision(int expectedRevision);

  ClinicQueueUpdate requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicQueueUpdate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicQueueUpdate(...).copyWith(id: 12, name: "My name")
  /// ```
  ClinicQueueUpdate call({
    ClinicQueueUpdatePolicyEnum policy,
    int expectedRevision,
    String requestId,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfClinicQueueUpdate.copyWith(...)` or call `instanceOfClinicQueueUpdate.copyWith.fieldName(value)` for a single field.
class _$ClinicQueueUpdateCWProxyImpl implements _$ClinicQueueUpdateCWProxy {
  const _$ClinicQueueUpdateCWProxyImpl(this._value);

  final ClinicQueueUpdate _value;

  @override
  ClinicQueueUpdate policy(ClinicQueueUpdatePolicyEnum policy) =>
      call(policy: policy);

  @override
  ClinicQueueUpdate expectedRevision(int expectedRevision) =>
      call(expectedRevision: expectedRevision);

  @override
  ClinicQueueUpdate requestId(String requestId) => call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicQueueUpdate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicQueueUpdate(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ClinicQueueUpdate call({
    Object? policy = const $CopyWithPlaceholder(),
    Object? expectedRevision = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return ClinicQueueUpdate(
      policy: policy == const $CopyWithPlaceholder() || policy == null
          ? _value.policy
          // ignore: cast_nullable_to_non_nullable
          : policy as ClinicQueueUpdatePolicyEnum,
      expectedRevision:
          expectedRevision == const $CopyWithPlaceholder() ||
              expectedRevision == null
          ? _value.expectedRevision
          // ignore: cast_nullable_to_non_nullable
          : expectedRevision as int,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
    );
  }
}

extension $ClinicQueueUpdateCopyWith on ClinicQueueUpdate {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfClinicQueueUpdate.copyWith(...)` or `instanceOfClinicQueueUpdate.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ClinicQueueUpdateCWProxy get copyWith =>
      _$ClinicQueueUpdateCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ClinicQueueUpdate _$ClinicQueueUpdateFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ClinicQueueUpdate', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const ['policy', 'expectedRevision', 'requestId'],
      );
      final val = ClinicQueueUpdate(
        policy: $checkedConvert(
          'policy',
          (v) => $enumDecode(_$ClinicQueueUpdatePolicyEnumEnumMap, v),
        ),
        expectedRevision: $checkedConvert(
          'expectedRevision',
          (v) => (v as num).toInt(),
        ),
        requestId: $checkedConvert('requestId', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$ClinicQueueUpdateToJson(ClinicQueueUpdate instance) =>
    <String, dynamic>{
      'policy': _$ClinicQueueUpdatePolicyEnumEnumMap[instance.policy]!,
      'expectedRevision': instance.expectedRevision,
      'requestId': instance.requestId,
    };

const _$ClinicQueueUpdatePolicyEnumEnumMap = {
  ClinicQueueUpdatePolicyEnum.arrival: 'arrival',
  ClinicQueueUpdatePolicyEnum.managed: 'managed',
};
