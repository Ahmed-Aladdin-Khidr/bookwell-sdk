// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'public_slot.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PublicSlotCWProxy {
  PublicSlot id(String id);

  PublicSlot publicName(String publicName);

  PublicSlot publicNameAr(String publicNameAr);

  PublicSlot startsAt(int startsAt);

  PublicSlot endsAt(int endsAt);

  PublicSlot kind(PublicSlotKindEnum kind);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PublicSlot(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PublicSlot(...).copyWith(id: 12, name: "My name")
  /// ```
  PublicSlot call({
    String id,
    String publicName,
    String publicNameAr,
    int startsAt,
    int endsAt,
    PublicSlotKindEnum kind,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPublicSlot.copyWith(...)` or call `instanceOfPublicSlot.copyWith.fieldName(value)` for a single field.
class _$PublicSlotCWProxyImpl implements _$PublicSlotCWProxy {
  const _$PublicSlotCWProxyImpl(this._value);

  final PublicSlot _value;

  @override
  PublicSlot id(String id) => call(id: id);

  @override
  PublicSlot publicName(String publicName) => call(publicName: publicName);

  @override
  PublicSlot publicNameAr(String publicNameAr) =>
      call(publicNameAr: publicNameAr);

  @override
  PublicSlot startsAt(int startsAt) => call(startsAt: startsAt);

  @override
  PublicSlot endsAt(int endsAt) => call(endsAt: endsAt);

  @override
  PublicSlot kind(PublicSlotKindEnum kind) => call(kind: kind);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PublicSlot(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PublicSlot(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PublicSlot call({
    Object? id = const $CopyWithPlaceholder(),
    Object? publicName = const $CopyWithPlaceholder(),
    Object? publicNameAr = const $CopyWithPlaceholder(),
    Object? startsAt = const $CopyWithPlaceholder(),
    Object? endsAt = const $CopyWithPlaceholder(),
    Object? kind = const $CopyWithPlaceholder(),
  }) {
    return PublicSlot(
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
          : kind as PublicSlotKindEnum,
    );
  }
}

extension $PublicSlotCopyWith on PublicSlot {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPublicSlot.copyWith(...)` or `instanceOfPublicSlot.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PublicSlotCWProxy get copyWith => _$PublicSlotCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PublicSlot _$PublicSlotFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PublicSlot', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'id',
          'publicName',
          'publicNameAr',
          'startsAt',
          'endsAt',
          'kind',
        ],
      );
      final val = PublicSlot(
        id: $checkedConvert('id', (v) => v as String),
        publicName: $checkedConvert('publicName', (v) => v as String),
        publicNameAr: $checkedConvert('publicNameAr', (v) => v as String),
        startsAt: $checkedConvert('startsAt', (v) => (v as num).toInt()),
        endsAt: $checkedConvert('endsAt', (v) => (v as num).toInt()),
        kind: $checkedConvert(
          'kind',
          (v) => $enumDecode(_$PublicSlotKindEnumEnumMap, v),
        ),
      );
      return val;
    });

Map<String, dynamic> _$PublicSlotToJson(PublicSlot instance) =>
    <String, dynamic>{
      'id': instance.id,
      'publicName': instance.publicName,
      'publicNameAr': instance.publicNameAr,
      'startsAt': instance.startsAt,
      'endsAt': instance.endsAt,
      'kind': _$PublicSlotKindEnumEnumMap[instance.kind]!,
    };

const _$PublicSlotKindEnumEnumMap = {
  PublicSlotKindEnum.clinic: 'clinic',
  PublicSlotKindEnum.video: 'video',
};
