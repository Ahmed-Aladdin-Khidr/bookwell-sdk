// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'clinic_queue_move_next.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ClinicQueueMoveNextCWProxy {
  ClinicQueueMoveNext source_(ClinicQueueMoveNextSource_Enum source_);

  ClinicQueueMoveNext appointmentId(String appointmentId);

  ClinicQueueMoveNext expectedRevision(int expectedRevision);

  ClinicQueueMoveNext requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicQueueMoveNext(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicQueueMoveNext(...).copyWith(id: 12, name: "My name")
  /// ```
  ClinicQueueMoveNext call({
    ClinicQueueMoveNextSource_Enum source_,
    String appointmentId,
    int expectedRevision,
    String requestId,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfClinicQueueMoveNext.copyWith(...)` or call `instanceOfClinicQueueMoveNext.copyWith.fieldName(value)` for a single field.
class _$ClinicQueueMoveNextCWProxyImpl implements _$ClinicQueueMoveNextCWProxy {
  const _$ClinicQueueMoveNextCWProxyImpl(this._value);

  final ClinicQueueMoveNext _value;

  @override
  ClinicQueueMoveNext source_(ClinicQueueMoveNextSource_Enum source_) =>
      call(source_: source_);

  @override
  ClinicQueueMoveNext appointmentId(String appointmentId) =>
      call(appointmentId: appointmentId);

  @override
  ClinicQueueMoveNext expectedRevision(int expectedRevision) =>
      call(expectedRevision: expectedRevision);

  @override
  ClinicQueueMoveNext requestId(String requestId) => call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicQueueMoveNext(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicQueueMoveNext(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ClinicQueueMoveNext call({
    Object? source_ = const $CopyWithPlaceholder(),
    Object? appointmentId = const $CopyWithPlaceholder(),
    Object? expectedRevision = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return ClinicQueueMoveNext(
      source_: source_ == const $CopyWithPlaceholder() || source_ == null
          ? _value.source_
          // ignore: cast_nullable_to_non_nullable
          : source_ as ClinicQueueMoveNextSource_Enum,
      appointmentId:
          appointmentId == const $CopyWithPlaceholder() || appointmentId == null
          ? _value.appointmentId
          // ignore: cast_nullable_to_non_nullable
          : appointmentId as String,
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

extension $ClinicQueueMoveNextCopyWith on ClinicQueueMoveNext {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfClinicQueueMoveNext.copyWith(...)` or `instanceOfClinicQueueMoveNext.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ClinicQueueMoveNextCWProxy get copyWith =>
      _$ClinicQueueMoveNextCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ClinicQueueMoveNext _$ClinicQueueMoveNextFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ClinicQueueMoveNext', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'source',
          'appointmentId',
          'expectedRevision',
          'requestId',
        ],
      );
      final val = ClinicQueueMoveNext(
        source_: $checkedConvert(
          'source',
          (v) => $enumDecode(_$ClinicQueueMoveNextSource_EnumEnumMap, v),
        ),
        appointmentId: $checkedConvert('appointmentId', (v) => v as String),
        expectedRevision: $checkedConvert(
          'expectedRevision',
          (v) => (v as num).toInt(),
        ),
        requestId: $checkedConvert('requestId', (v) => v as String),
      );
      return val;
    }, fieldKeyMap: const {'source_': 'source'});

Map<String, dynamic> _$ClinicQueueMoveNextToJson(
  ClinicQueueMoveNext instance,
) => <String, dynamic>{
  'source': _$ClinicQueueMoveNextSource_EnumEnumMap[instance.source_]!,
  'appointmentId': instance.appointmentId,
  'expectedRevision': instance.expectedRevision,
  'requestId': instance.requestId,
};

const _$ClinicQueueMoveNextSource_EnumEnumMap = {
  ClinicQueueMoveNextSource_Enum.patient: 'patient',
  ClinicQueueMoveNextSource_Enum.office: 'office',
};
