// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'staff_clinic_queue.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$StaffClinicQueueCWProxy {
  StaffClinicQueue queue(ClinicQueue queue);

  StaffClinicQueue arrivalRequests(int arrivalRequests);

  StaffClinicQueue appointments(List<StaffAppointment> appointments);

  StaffClinicQueue nextAfter(String? nextAfter);

  StaffClinicQueue officeAppointments(
    List<OfficeAppointment>? officeAppointments,
  );

  StaffClinicQueue queuePolicy(StaffClinicQueueQueuePolicyEnum? queuePolicy);

  StaffClinicQueue queueRevision(int? queueRevision);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `StaffClinicQueue(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// StaffClinicQueue(...).copyWith(id: 12, name: "My name")
  /// ```
  StaffClinicQueue call({
    ClinicQueue queue,
    int arrivalRequests,
    List<StaffAppointment> appointments,
    String? nextAfter,
    List<OfficeAppointment>? officeAppointments,
    StaffClinicQueueQueuePolicyEnum? queuePolicy,
    int? queueRevision,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfStaffClinicQueue.copyWith(...)` or call `instanceOfStaffClinicQueue.copyWith.fieldName(value)` for a single field.
class _$StaffClinicQueueCWProxyImpl implements _$StaffClinicQueueCWProxy {
  const _$StaffClinicQueueCWProxyImpl(this._value);

  final StaffClinicQueue _value;

  @override
  StaffClinicQueue queue(ClinicQueue queue) => call(queue: queue);

  @override
  StaffClinicQueue arrivalRequests(int arrivalRequests) =>
      call(arrivalRequests: arrivalRequests);

  @override
  StaffClinicQueue appointments(List<StaffAppointment> appointments) =>
      call(appointments: appointments);

  @override
  StaffClinicQueue nextAfter(String? nextAfter) => call(nextAfter: nextAfter);

  @override
  StaffClinicQueue officeAppointments(
    List<OfficeAppointment>? officeAppointments,
  ) => call(officeAppointments: officeAppointments);

  @override
  StaffClinicQueue queuePolicy(StaffClinicQueueQueuePolicyEnum? queuePolicy) =>
      call(queuePolicy: queuePolicy);

  @override
  StaffClinicQueue queueRevision(int? queueRevision) =>
      call(queueRevision: queueRevision);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `StaffClinicQueue(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// StaffClinicQueue(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  StaffClinicQueue call({
    Object? queue = const $CopyWithPlaceholder(),
    Object? arrivalRequests = const $CopyWithPlaceholder(),
    Object? appointments = const $CopyWithPlaceholder(),
    Object? nextAfter = const $CopyWithPlaceholder(),
    Object? officeAppointments = const $CopyWithPlaceholder(),
    Object? queuePolicy = const $CopyWithPlaceholder(),
    Object? queueRevision = const $CopyWithPlaceholder(),
  }) {
    return StaffClinicQueue(
      queue: queue == const $CopyWithPlaceholder() || queue == null
          ? _value.queue
          // ignore: cast_nullable_to_non_nullable
          : queue as ClinicQueue,
      arrivalRequests:
          arrivalRequests == const $CopyWithPlaceholder() ||
              arrivalRequests == null
          ? _value.arrivalRequests
          // ignore: cast_nullable_to_non_nullable
          : arrivalRequests as int,
      appointments:
          appointments == const $CopyWithPlaceholder() || appointments == null
          ? _value.appointments
          // ignore: cast_nullable_to_non_nullable
          : appointments as List<StaffAppointment>,
      nextAfter: nextAfter == const $CopyWithPlaceholder()
          ? _value.nextAfter
          // ignore: cast_nullable_to_non_nullable
          : nextAfter as String?,
      officeAppointments: officeAppointments == const $CopyWithPlaceholder()
          ? _value.officeAppointments
          // ignore: cast_nullable_to_non_nullable
          : officeAppointments as List<OfficeAppointment>?,
      queuePolicy: queuePolicy == const $CopyWithPlaceholder()
          ? _value.queuePolicy
          // ignore: cast_nullable_to_non_nullable
          : queuePolicy as StaffClinicQueueQueuePolicyEnum?,
      queueRevision: queueRevision == const $CopyWithPlaceholder()
          ? _value.queueRevision
          // ignore: cast_nullable_to_non_nullable
          : queueRevision as int?,
    );
  }
}

extension $StaffClinicQueueCopyWith on StaffClinicQueue {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfStaffClinicQueue.copyWith(...)` or `instanceOfStaffClinicQueue.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$StaffClinicQueueCWProxy get copyWith => _$StaffClinicQueueCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

StaffClinicQueue _$StaffClinicQueueFromJson(Map<String, dynamic> json) =>
    $checkedCreate('StaffClinicQueue', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'queue',
          'arrivalRequests',
          'appointments',
          'nextAfter',
        ],
      );
      final val = StaffClinicQueue(
        queue: $checkedConvert(
          'queue',
          (v) => ClinicQueue.fromJson(v as Map<String, dynamic>),
        ),
        arrivalRequests: $checkedConvert(
          'arrivalRequests',
          (v) => (v as num).toInt(),
        ),
        appointments: $checkedConvert(
          'appointments',
          (v) => (v as List<dynamic>)
              .map((e) => StaffAppointment.fromJson(e as Map<String, dynamic>))
              .toList(),
        ),
        nextAfter: $checkedConvert('nextAfter', (v) => v as String?),
        officeAppointments: $checkedConvert(
          'officeAppointments',
          (v) => (v as List<dynamic>?)
              ?.map(
                (e) => OfficeAppointment.fromJson(e as Map<String, dynamic>),
              )
              .toList(),
        ),
        queuePolicy: $checkedConvert(
          'queuePolicy',
          (v) =>
              $enumDecodeNullable(_$StaffClinicQueueQueuePolicyEnumEnumMap, v),
        ),
        queueRevision: $checkedConvert(
          'queueRevision',
          (v) => (v as num?)?.toInt(),
        ),
      );
      return val;
    });

Map<String, dynamic> _$StaffClinicQueueToJson(StaffClinicQueue instance) =>
    <String, dynamic>{
      'queue': instance.queue.toJson(),
      'arrivalRequests': instance.arrivalRequests,
      'appointments': instance.appointments.map((e) => e.toJson()).toList(),
      'nextAfter': instance.nextAfter,
      'officeAppointments': ?instance.officeAppointments
          ?.map((e) => e.toJson())
          .toList(),
      'queuePolicy':
          ?_$StaffClinicQueueQueuePolicyEnumEnumMap[instance.queuePolicy],
      'queueRevision': ?instance.queueRevision,
    };

const _$StaffClinicQueueQueuePolicyEnumEnumMap = {
  StaffClinicQueueQueuePolicyEnum.arrival: 'arrival',
  StaffClinicQueueQueuePolicyEnum.managed: 'managed',
};
