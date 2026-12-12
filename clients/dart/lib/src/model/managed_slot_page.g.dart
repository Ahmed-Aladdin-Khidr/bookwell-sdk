// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'managed_slot_page.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ManagedSlotPageCWProxy {
  ManagedSlotPage slots(List<ManagedSlot> slots);

  ManagedSlotPage nextAfter(String? nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ManagedSlotPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ManagedSlotPage(...).copyWith(id: 12, name: "My name")
  /// ```
  ManagedSlotPage call({List<ManagedSlot> slots, String? nextAfter});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfManagedSlotPage.copyWith(...)` or call `instanceOfManagedSlotPage.copyWith.fieldName(value)` for a single field.
class _$ManagedSlotPageCWProxyImpl implements _$ManagedSlotPageCWProxy {
  const _$ManagedSlotPageCWProxyImpl(this._value);

  final ManagedSlotPage _value;

  @override
  ManagedSlotPage slots(List<ManagedSlot> slots) => call(slots: slots);

  @override
  ManagedSlotPage nextAfter(String? nextAfter) => call(nextAfter: nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ManagedSlotPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ManagedSlotPage(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ManagedSlotPage call({
    Object? slots = const $CopyWithPlaceholder(),
    Object? nextAfter = const $CopyWithPlaceholder(),
  }) {
    return ManagedSlotPage(
      slots: slots == const $CopyWithPlaceholder() || slots == null
          ? _value.slots
          // ignore: cast_nullable_to_non_nullable
          : slots as List<ManagedSlot>,
      nextAfter: nextAfter == const $CopyWithPlaceholder()
          ? _value.nextAfter
          // ignore: cast_nullable_to_non_nullable
          : nextAfter as String?,
    );
  }
}

extension $ManagedSlotPageCopyWith on ManagedSlotPage {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfManagedSlotPage.copyWith(...)` or `instanceOfManagedSlotPage.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ManagedSlotPageCWProxy get copyWith => _$ManagedSlotPageCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ManagedSlotPage _$ManagedSlotPageFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ManagedSlotPage', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['slots', 'nextAfter']);
      final val = ManagedSlotPage(
        slots: $checkedConvert(
          'slots',
          (v) => (v as List<dynamic>)
              .map((e) => ManagedSlot.fromJson(e as Map<String, dynamic>))
              .toList(),
        ),
        nextAfter: $checkedConvert('nextAfter', (v) => v as String?),
      );
      return val;
    });

Map<String, dynamic> _$ManagedSlotPageToJson(ManagedSlotPage instance) =>
    <String, dynamic>{
      'slots': instance.slots.map((e) => e.toJson()).toList(),
      'nextAfter': instance.nextAfter,
    };
