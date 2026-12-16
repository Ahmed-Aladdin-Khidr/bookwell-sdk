// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'my_appointment_queue.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$MyAppointmentQueueCWProxy {
  MyAppointmentQueue queue(ClinicQueue queue);

  MyAppointmentQueue status(MyAppointmentQueueStatusEnum status);

  MyAppointmentQueue position(int? position);

  MyAppointmentQueue practitionerAvailable(bool practitionerAvailable);

  MyAppointmentQueue clinicianInConsultation(bool clinicianInConsultation);

  MyAppointmentQueue isCurrentClinicDay(bool isCurrentClinicDay);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `MyAppointmentQueue(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// MyAppointmentQueue(...).copyWith(id: 12, name: "My name")
  /// ```
  MyAppointmentQueue call({
    ClinicQueue queue,
    MyAppointmentQueueStatusEnum status,
    int? position,
    bool practitionerAvailable,
    bool clinicianInConsultation,
    bool isCurrentClinicDay,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfMyAppointmentQueue.copyWith(...)` or call `instanceOfMyAppointmentQueue.copyWith.fieldName(value)` for a single field.
class _$MyAppointmentQueueCWProxyImpl implements _$MyAppointmentQueueCWProxy {
  const _$MyAppointmentQueueCWProxyImpl(this._value);

  final MyAppointmentQueue _value;

  @override
  MyAppointmentQueue queue(ClinicQueue queue) => call(queue: queue);

  @override
  MyAppointmentQueue status(MyAppointmentQueueStatusEnum status) =>
      call(status: status);

  @override
  MyAppointmentQueue position(int? position) => call(position: position);

  @override
  MyAppointmentQueue practitionerAvailable(bool practitionerAvailable) =>
      call(practitionerAvailable: practitionerAvailable);

  @override
  MyAppointmentQueue clinicianInConsultation(bool clinicianInConsultation) =>
      call(clinicianInConsultation: clinicianInConsultation);

  @override
  MyAppointmentQueue isCurrentClinicDay(bool isCurrentClinicDay) =>
      call(isCurrentClinicDay: isCurrentClinicDay);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `MyAppointmentQueue(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// MyAppointmentQueue(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  MyAppointmentQueue call({
    Object? queue = const $CopyWithPlaceholder(),
    Object? status = const $CopyWithPlaceholder(),
    Object? position = const $CopyWithPlaceholder(),
    Object? practitionerAvailable = const $CopyWithPlaceholder(),
    Object? clinicianInConsultation = const $CopyWithPlaceholder(),
    Object? isCurrentClinicDay = const $CopyWithPlaceholder(),
  }) {
    return MyAppointmentQueue(
      queue: queue == const $CopyWithPlaceholder() || queue == null
          ? _value.queue
          // ignore: cast_nullable_to_non_nullable
          : queue as ClinicQueue,
      status: status == const $CopyWithPlaceholder() || status == null
          ? _value.status
          // ignore: cast_nullable_to_non_nullable
          : status as MyAppointmentQueueStatusEnum,
      position: position == const $CopyWithPlaceholder()
          ? _value.position
          // ignore: cast_nullable_to_non_nullable
          : position as int?,
      practitionerAvailable:
          practitionerAvailable == const $CopyWithPlaceholder() ||
              practitionerAvailable == null
          ? _value.practitionerAvailable
          // ignore: cast_nullable_to_non_nullable
          : practitionerAvailable as bool,
      clinicianInConsultation:
          clinicianInConsultation == const $CopyWithPlaceholder() ||
              clinicianInConsultation == null
          ? _value.clinicianInConsultation
          // ignore: cast_nullable_to_non_nullable
          : clinicianInConsultation as bool,
      isCurrentClinicDay:
          isCurrentClinicDay == const $CopyWithPlaceholder() ||
              isCurrentClinicDay == null
          ? _value.isCurrentClinicDay
          // ignore: cast_nullable_to_non_nullable
          : isCurrentClinicDay as bool,
    );
  }
}

extension $MyAppointmentQueueCopyWith on MyAppointmentQueue {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfMyAppointmentQueue.copyWith(...)` or `instanceOfMyAppointmentQueue.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$MyAppointmentQueueCWProxy get copyWith =>
      _$MyAppointmentQueueCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

MyAppointmentQueue _$MyAppointmentQueueFromJson(Map<String, dynamic> json) =>
    $checkedCreate('MyAppointmentQueue', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'queue',
          'status',
          'position',
          'practitionerAvailable',
          'clinicianInConsultation',
          'isCurrentClinicDay',
        ],
      );
      final val = MyAppointmentQueue(
        queue: $checkedConvert(
          'queue',
          (v) => ClinicQueue.fromJson(v as Map<String, dynamic>),
        ),
        status: $checkedConvert(
          'status',
          (v) => $enumDecode(_$MyAppointmentQueueStatusEnumEnumMap, v),
        ),
        position: $checkedConvert('position', (v) => (v as num?)?.toInt()),
        practitionerAvailable: $checkedConvert(
          'practitionerAvailable',
          (v) => v as bool,
        ),
        clinicianInConsultation: $checkedConvert(
          'clinicianInConsultation',
          (v) => v as bool,
        ),
        isCurrentClinicDay: $checkedConvert(
          'isCurrentClinicDay',
          (v) => v as bool,
        ),
      );
      return val;
    });

Map<String, dynamic> _$MyAppointmentQueueToJson(MyAppointmentQueue instance) =>
    <String, dynamic>{
      'queue': instance.queue.toJson(),
      'status': _$MyAppointmentQueueStatusEnumEnumMap[instance.status]!,
      'position': instance.position,
      'practitionerAvailable': instance.practitionerAvailable,
      'clinicianInConsultation': instance.clinicianInConsultation,
      'isCurrentClinicDay': instance.isCurrentClinicDay,
    };

const _$MyAppointmentQueueStatusEnumEnumMap = {
  MyAppointmentQueueStatusEnum.pendingApproval: 'pending_approval',
  MyAppointmentQueueStatusEnum.scheduled: 'scheduled',
  MyAppointmentQueueStatusEnum.rejected: 'rejected',
  MyAppointmentQueueStatusEnum.checkedIn: 'checked_in',
  MyAppointmentQueueStatusEnum.inConsultation: 'in_consultation',
  MyAppointmentQueueStatusEnum.completed: 'completed',
  MyAppointmentQueueStatusEnum.cancelled: 'cancelled',
  MyAppointmentQueueStatusEnum.noShow: 'no_show',
};
