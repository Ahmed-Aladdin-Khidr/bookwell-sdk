// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'clinic_cancellation.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ClinicCancellationCWProxy {
  ClinicCancellation reason(ClinicCancellationReasonEnum reason);

  ClinicCancellation at(int at);

  ClinicCancellation phoneFollowUpRequired(bool phoneFollowUpRequired);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicCancellation(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicCancellation(...).copyWith(id: 12, name: "My name")
  /// ```
  ClinicCancellation call({
    ClinicCancellationReasonEnum reason,
    int at,
    bool phoneFollowUpRequired,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfClinicCancellation.copyWith(...)` or call `instanceOfClinicCancellation.copyWith.fieldName(value)` for a single field.
class _$ClinicCancellationCWProxyImpl implements _$ClinicCancellationCWProxy {
  const _$ClinicCancellationCWProxyImpl(this._value);

  final ClinicCancellation _value;

  @override
  ClinicCancellation reason(ClinicCancellationReasonEnum reason) =>
      call(reason: reason);

  @override
  ClinicCancellation at(int at) => call(at: at);

  @override
  ClinicCancellation phoneFollowUpRequired(bool phoneFollowUpRequired) =>
      call(phoneFollowUpRequired: phoneFollowUpRequired);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicCancellation(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicCancellation(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ClinicCancellation call({
    Object? reason = const $CopyWithPlaceholder(),
    Object? at = const $CopyWithPlaceholder(),
    Object? phoneFollowUpRequired = const $CopyWithPlaceholder(),
  }) {
    return ClinicCancellation(
      reason: reason == const $CopyWithPlaceholder() || reason == null
          ? _value.reason
          // ignore: cast_nullable_to_non_nullable
          : reason as ClinicCancellationReasonEnum,
      at: at == const $CopyWithPlaceholder() || at == null
          ? _value.at
          // ignore: cast_nullable_to_non_nullable
          : at as int,
      phoneFollowUpRequired:
          phoneFollowUpRequired == const $CopyWithPlaceholder() ||
              phoneFollowUpRequired == null
          ? _value.phoneFollowUpRequired
          // ignore: cast_nullable_to_non_nullable
          : phoneFollowUpRequired as bool,
    );
  }
}

extension $ClinicCancellationCopyWith on ClinicCancellation {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfClinicCancellation.copyWith(...)` or `instanceOfClinicCancellation.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ClinicCancellationCWProxy get copyWith =>
      _$ClinicCancellationCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ClinicCancellation _$ClinicCancellationFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ClinicCancellation', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const ['reason', 'at', 'phoneFollowUpRequired'],
      );
      final val = ClinicCancellation(
        reason: $checkedConvert(
          'reason',
          (v) => $enumDecode(_$ClinicCancellationReasonEnumEnumMap, v),
        ),
        at: $checkedConvert('at', (v) => (v as num).toInt()),
        phoneFollowUpRequired: $checkedConvert(
          'phoneFollowUpRequired',
          (v) => v as bool,
        ),
      );
      return val;
    });

Map<String, dynamic> _$ClinicCancellationToJson(ClinicCancellation instance) =>
    <String, dynamic>{
      'reason': _$ClinicCancellationReasonEnumEnumMap[instance.reason]!,
      'at': instance.at,
      'phoneFollowUpRequired': instance.phoneFollowUpRequired,
    };

const _$ClinicCancellationReasonEnumEnumMap = {
  ClinicCancellationReasonEnum.clinicRejected: 'clinic_rejected',
  ClinicCancellationReasonEnum.slotReassigned: 'slot_reassigned',
};
