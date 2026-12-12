// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'slot_create.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$SlotCreateCWProxy {
  SlotCreate practitionerId(int practitionerId);

  SlotCreate publicName(String publicName);

  SlotCreate publicNameAr(String publicNameAr);

  SlotCreate startsAt(int startsAt);

  SlotCreate durationMinutes(int durationMinutes);

  SlotCreate kind(SlotCreateKindEnum kind);

  SlotCreate confirmPublic(bool confirmPublic);

  SlotCreate requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `SlotCreate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// SlotCreate(...).copyWith(id: 12, name: "My name")
  /// ```
  SlotCreate call({
    int practitionerId,
    String publicName,
    String publicNameAr,
    int startsAt,
    int durationMinutes,
    SlotCreateKindEnum kind,
    bool confirmPublic,
    String requestId,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfSlotCreate.copyWith(...)` or call `instanceOfSlotCreate.copyWith.fieldName(value)` for a single field.
class _$SlotCreateCWProxyImpl implements _$SlotCreateCWProxy {
  const _$SlotCreateCWProxyImpl(this._value);

  final SlotCreate _value;

  @override
  SlotCreate practitionerId(int practitionerId) =>
      call(practitionerId: practitionerId);

  @override
  SlotCreate publicName(String publicName) => call(publicName: publicName);

  @override
  SlotCreate publicNameAr(String publicNameAr) =>
      call(publicNameAr: publicNameAr);

  @override
  SlotCreate startsAt(int startsAt) => call(startsAt: startsAt);

  @override
  SlotCreate durationMinutes(int durationMinutes) =>
      call(durationMinutes: durationMinutes);

  @override
  SlotCreate kind(SlotCreateKindEnum kind) => call(kind: kind);

  @override
  SlotCreate confirmPublic(bool confirmPublic) =>
      call(confirmPublic: confirmPublic);

  @override
  SlotCreate requestId(String requestId) => call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `SlotCreate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// SlotCreate(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  SlotCreate call({
    Object? practitionerId = const $CopyWithPlaceholder(),
    Object? publicName = const $CopyWithPlaceholder(),
    Object? publicNameAr = const $CopyWithPlaceholder(),
    Object? startsAt = const $CopyWithPlaceholder(),
    Object? durationMinutes = const $CopyWithPlaceholder(),
    Object? kind = const $CopyWithPlaceholder(),
    Object? confirmPublic = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return SlotCreate(
      practitionerId:
          practitionerId == const $CopyWithPlaceholder() ||
              practitionerId == null
          ? _value.practitionerId
          // ignore: cast_nullable_to_non_nullable
          : practitionerId as int,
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
      durationMinutes:
          durationMinutes == const $CopyWithPlaceholder() ||
              durationMinutes == null
          ? _value.durationMinutes
          // ignore: cast_nullable_to_non_nullable
          : durationMinutes as int,
      kind: kind == const $CopyWithPlaceholder() || kind == null
          ? _value.kind
          // ignore: cast_nullable_to_non_nullable
          : kind as SlotCreateKindEnum,
      confirmPublic:
          confirmPublic == const $CopyWithPlaceholder() || confirmPublic == null
          ? _value.confirmPublic
          // ignore: cast_nullable_to_non_nullable
          : confirmPublic as bool,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
    );
  }
}

extension $SlotCreateCopyWith on SlotCreate {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfSlotCreate.copyWith(...)` or `instanceOfSlotCreate.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$SlotCreateCWProxy get copyWith => _$SlotCreateCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

SlotCreate _$SlotCreateFromJson(Map<String, dynamic> json) =>
    $checkedCreate('SlotCreate', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'practitionerId',
          'publicName',
          'publicNameAr',
          'startsAt',
          'durationMinutes',
          'kind',
          'confirmPublic',
          'requestId',
        ],
      );
      final val = SlotCreate(
        practitionerId: $checkedConvert(
          'practitionerId',
          (v) => (v as num).toInt(),
        ),
        publicName: $checkedConvert('publicName', (v) => v as String),
        publicNameAr: $checkedConvert('publicNameAr', (v) => v as String),
        startsAt: $checkedConvert('startsAt', (v) => (v as num).toInt()),
        durationMinutes: $checkedConvert(
          'durationMinutes',
          (v) => (v as num).toInt(),
        ),
        kind: $checkedConvert(
          'kind',
          (v) => $enumDecode(_$SlotCreateKindEnumEnumMap, v),
        ),
        confirmPublic: $checkedConvert('confirmPublic', (v) => v as bool),
        requestId: $checkedConvert('requestId', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$SlotCreateToJson(SlotCreate instance) =>
    <String, dynamic>{
      'practitionerId': instance.practitionerId,
      'publicName': instance.publicName,
      'publicNameAr': instance.publicNameAr,
      'startsAt': instance.startsAt,
      'durationMinutes': instance.durationMinutes,
      'kind': _$SlotCreateKindEnumEnumMap[instance.kind]!,
      'confirmPublic': instance.confirmPublic,
      'requestId': instance.requestId,
    };

const _$SlotCreateKindEnumEnumMap = {
  SlotCreateKindEnum.clinic: 'clinic',
  SlotCreateKindEnum.video: 'video',
};
