// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'clinic_queue.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ClinicQueueCWProxy {
  ClinicQueue clinicDay(String clinicDay);

  ClinicQueue waiting(int waiting);

  ClinicQueue inConsultation(int inConsultation);

  ClinicQueue generatedAt(int generatedAt);

  ClinicQueue refreshAfterSeconds(
    ClinicQueueRefreshAfterSecondsEnum refreshAfterSeconds,
  );

  ClinicQueue policy(ClinicQueuePolicyEnum? policy);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicQueue(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicQueue(...).copyWith(id: 12, name: "My name")
  /// ```
  ClinicQueue call({
    String clinicDay,
    int waiting,
    int inConsultation,
    int generatedAt,
    ClinicQueueRefreshAfterSecondsEnum refreshAfterSeconds,
    ClinicQueuePolicyEnum? policy,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfClinicQueue.copyWith(...)` or call `instanceOfClinicQueue.copyWith.fieldName(value)` for a single field.
class _$ClinicQueueCWProxyImpl implements _$ClinicQueueCWProxy {
  const _$ClinicQueueCWProxyImpl(this._value);

  final ClinicQueue _value;

  @override
  ClinicQueue clinicDay(String clinicDay) => call(clinicDay: clinicDay);

  @override
  ClinicQueue waiting(int waiting) => call(waiting: waiting);

  @override
  ClinicQueue inConsultation(int inConsultation) =>
      call(inConsultation: inConsultation);

  @override
  ClinicQueue generatedAt(int generatedAt) => call(generatedAt: generatedAt);

  @override
  ClinicQueue refreshAfterSeconds(
    ClinicQueueRefreshAfterSecondsEnum refreshAfterSeconds,
  ) => call(refreshAfterSeconds: refreshAfterSeconds);

  @override
  ClinicQueue policy(ClinicQueuePolicyEnum? policy) => call(policy: policy);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicQueue(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicQueue(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ClinicQueue call({
    Object? clinicDay = const $CopyWithPlaceholder(),
    Object? waiting = const $CopyWithPlaceholder(),
    Object? inConsultation = const $CopyWithPlaceholder(),
    Object? generatedAt = const $CopyWithPlaceholder(),
    Object? refreshAfterSeconds = const $CopyWithPlaceholder(),
    Object? policy = const $CopyWithPlaceholder(),
  }) {
    return ClinicQueue(
      clinicDay: clinicDay == const $CopyWithPlaceholder() || clinicDay == null
          ? _value.clinicDay
          // ignore: cast_nullable_to_non_nullable
          : clinicDay as String,
      waiting: waiting == const $CopyWithPlaceholder() || waiting == null
          ? _value.waiting
          // ignore: cast_nullable_to_non_nullable
          : waiting as int,
      inConsultation:
          inConsultation == const $CopyWithPlaceholder() ||
              inConsultation == null
          ? _value.inConsultation
          // ignore: cast_nullable_to_non_nullable
          : inConsultation as int,
      generatedAt:
          generatedAt == const $CopyWithPlaceholder() || generatedAt == null
          ? _value.generatedAt
          // ignore: cast_nullable_to_non_nullable
          : generatedAt as int,
      refreshAfterSeconds:
          refreshAfterSeconds == const $CopyWithPlaceholder() ||
              refreshAfterSeconds == null
          ? _value.refreshAfterSeconds
          // ignore: cast_nullable_to_non_nullable
          : refreshAfterSeconds as ClinicQueueRefreshAfterSecondsEnum,
      policy: policy == const $CopyWithPlaceholder()
          ? _value.policy
          // ignore: cast_nullable_to_non_nullable
          : policy as ClinicQueuePolicyEnum?,
    );
  }
}

extension $ClinicQueueCopyWith on ClinicQueue {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfClinicQueue.copyWith(...)` or `instanceOfClinicQueue.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ClinicQueueCWProxy get copyWith => _$ClinicQueueCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ClinicQueue _$ClinicQueueFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ClinicQueue', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'clinicDay',
          'waiting',
          'inConsultation',
          'generatedAt',
          'refreshAfterSeconds',
        ],
      );
      final val = ClinicQueue(
        clinicDay: $checkedConvert('clinicDay', (v) => v as String),
        waiting: $checkedConvert('waiting', (v) => (v as num).toInt()),
        inConsultation: $checkedConvert(
          'inConsultation',
          (v) => (v as num).toInt(),
        ),
        generatedAt: $checkedConvert('generatedAt', (v) => (v as num).toInt()),
        refreshAfterSeconds: $checkedConvert(
          'refreshAfterSeconds',
          (v) => $enumDecode(_$ClinicQueueRefreshAfterSecondsEnumEnumMap, v),
        ),
        policy: $checkedConvert(
          'policy',
          (v) => $enumDecodeNullable(_$ClinicQueuePolicyEnumEnumMap, v),
        ),
      );
      return val;
    });

Map<String, dynamic> _$ClinicQueueToJson(ClinicQueue instance) =>
    <String, dynamic>{
      'clinicDay': instance.clinicDay,
      'waiting': instance.waiting,
      'inConsultation': instance.inConsultation,
      'generatedAt': instance.generatedAt,
      'refreshAfterSeconds':
          _$ClinicQueueRefreshAfterSecondsEnumEnumMap[instance
              .refreshAfterSeconds]!,
      'policy': ?_$ClinicQueuePolicyEnumEnumMap[instance.policy],
    };

const _$ClinicQueueRefreshAfterSecondsEnumEnumMap = {
  ClinicQueueRefreshAfterSecondsEnum.number15: 15,
};

const _$ClinicQueuePolicyEnumEnumMap = {
  ClinicQueuePolicyEnum.arrival: 'arrival',
  ClinicQueuePolicyEnum.managed: 'managed',
};
