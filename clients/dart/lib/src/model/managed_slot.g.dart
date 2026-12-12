// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'managed_slot.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ManagedSlotCWProxy {
  ManagedSlot id(String id);

  ManagedSlot publicName(String publicName);

  ManagedSlot publicNameAr(String publicNameAr);

  ManagedSlot startsAt(int startsAt);

  ManagedSlot endsAt(int endsAt);

  ManagedSlot kind(ManagedSlotKindEnum kind);

  ManagedSlot practitionerId(int practitionerId);

  ManagedSlot status(ManagedSlotStatusEnum status);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ManagedSlot(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ManagedSlot(...).copyWith(id: 12, name: "My name")
  /// ```
  ManagedSlot call({
    String id,
    String publicName,
    String publicNameAr,
    int startsAt,
    int endsAt,
    ManagedSlotKindEnum kind,
    int practitionerId,
    ManagedSlotStatusEnum status,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfManagedSlot.copyWith(...)` or call `instanceOfManagedSlot.copyWith.fieldName(value)` for a single field.
class _$ManagedSlotCWProxyImpl implements _$ManagedSlotCWProxy {
  const _$ManagedSlotCWProxyImpl(this._value);

  final ManagedSlot _value;

  @override
  ManagedSlot id(String id) => call(id: id);

  @override
  ManagedSlot publicName(String publicName) => call(publicName: publicName);

  @override
  ManagedSlot publicNameAr(String publicNameAr) =>
      call(publicNameAr: publicNameAr);

  @override
  ManagedSlot startsAt(int startsAt) => call(startsAt: startsAt);

  @override
  ManagedSlot endsAt(int endsAt) => call(endsAt: endsAt);

  @override
  ManagedSlot kind(ManagedSlotKindEnum kind) => call(kind: kind);

  @override
  ManagedSlot practitionerId(int practitionerId) =>
      call(practitionerId: practitionerId);

  @override
  ManagedSlot status(ManagedSlotStatusEnum status) => call(status: status);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ManagedSlot(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ManagedSlot(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ManagedSlot call({
    Object? id = const $CopyWithPlaceholder(),
    Object? publicName = const $CopyWithPlaceholder(),
    Object? publicNameAr = const $CopyWithPlaceholder(),
    Object? startsAt = const $CopyWithPlaceholder(),
    Object? endsAt = const $CopyWithPlaceholder(),
    Object? kind = const $CopyWithPlaceholder(),
    Object? practitionerId = const $CopyWithPlaceholder(),
    Object? status = const $CopyWithPlaceholder(),
  }) {
    return ManagedSlot(
      id: id == const $CopyWithPlaceholder() || id == null
          ? _value.id
          // ignore: cast_nullable_to_non_nullable
          : id as String,
      publicName:
          publicName == const $CopyWithPlaceholder() || publicName == null
          ? _value.publicName
          // ignore: cast_nullable_to_non_nullable
          : publicName as String,
      publicNameAr:
          publicNameAr == const $CopyWithPlaceholder() || publicNameAr == null
          ? _value.publicNameAr
          // ignore: cast_nullable_to_non_nullable
          : publicNameAr as String,
      startsAt: startsAt == const $CopyWithPlaceholder() || startsAt == null
          ? _value.startsAt
          // ignore: cast_nullable_to_non_nullable
          : startsAt as int,
      endsAt: endsAt == const $CopyWithPlaceholder() || endsAt == null
          ? _value.endsAt
          // ignore: cast_nullable_to_non_nullable
          : endsAt as int,
      kind: kind == const $CopyWithPlaceholder() || kind == null
          ? _value.kind
          // ignore: cast_nullable_to_non_nullable
          : kind as ManagedSlotKindEnum,
      practitionerId:
          practitionerId == const $CopyWithPlaceholder() ||
              practitionerId == null
          ? _value.practitionerId
          // ignore: cast_nullable_to_non_nullable
          : practitionerId as int,
      status: status == const $CopyWithPlaceholder() || status == null
          ? _value.status
          // ignore: cast_nullable_to_non_nullable
          : status as ManagedSlotStatusEnum,
    );
  }
}

extension $ManagedSlotCopyWith on ManagedSlot {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfManagedSlot.copyWith(...)` or `instanceOfManagedSlot.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ManagedSlotCWProxy get copyWith => _$ManagedSlotCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ManagedSlot _$ManagedSlotFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ManagedSlot', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'id',
          'publicName',
          'publicNameAr',
          'startsAt',
          'endsAt',
          'kind',
          'practitionerId',
          'status',
        ],
      );
      final val = ManagedSlot(
        id: $checkedConvert('id', (v) => v as String),
        publicName: $checkedConvert('publicName', (v) => v as String),
        publicNameAr: $checkedConvert('publicNameAr', (v) => v as String),
        startsAt: $checkedConvert('startsAt', (v) => (v as num).toInt()),
        endsAt: $checkedConvert('endsAt', (v) => (v as num).toInt()),
        kind: $checkedConvert(
          'kind',
          (v) => $enumDecode(_$ManagedSlotKindEnumEnumMap, v),
        ),
        practitionerId: $checkedConvert(
          'practitionerId',
          (v) => (v as num).toInt(),
        ),
        status: $checkedConvert(
          'status',
          (v) => $enumDecode(_$ManagedSlotStatusEnumEnumMap, v),
        ),
      );
      return val;
    });

Map<String, dynamic> _$ManagedSlotToJson(ManagedSlot instance) =>
    <String, dynamic>{
      'id': instance.id,
      'publicName': instance.publicName,
      'publicNameAr': instance.publicNameAr,
      'startsAt': instance.startsAt,
      'endsAt': instance.endsAt,
      'kind': _$ManagedSlotKindEnumEnumMap[instance.kind]!,
      'practitionerId': instance.practitionerId,
      'status': _$ManagedSlotStatusEnumEnumMap[instance.status]!,
    };

const _$ManagedSlotKindEnumEnumMap = {
  ManagedSlotKindEnum.clinic: 'clinic',
  ManagedSlotKindEnum.video: 'video',
};

const _$ManagedSlotStatusEnumEnumMap = {
  ManagedSlotStatusEnum.open: 'open',
  ManagedSlotStatusEnum.booked: 'booked',
  ManagedSlotStatusEnum.cancelled: 'cancelled',
};
