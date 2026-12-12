// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'public_slot_page.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PublicSlotPageCWProxy {
  PublicSlotPage slots(List<PublicSlot> slots);

  PublicSlotPage nextAfter(String? nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PublicSlotPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PublicSlotPage(...).copyWith(id: 12, name: "My name")
  /// ```
  PublicSlotPage call({List<PublicSlot> slots, String? nextAfter});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPublicSlotPage.copyWith(...)` or call `instanceOfPublicSlotPage.copyWith.fieldName(value)` for a single field.
class _$PublicSlotPageCWProxyImpl implements _$PublicSlotPageCWProxy {
  const _$PublicSlotPageCWProxyImpl(this._value);

  final PublicSlotPage _value;

  @override
  PublicSlotPage slots(List<PublicSlot> slots) => call(slots: slots);

  @override
  PublicSlotPage nextAfter(String? nextAfter) => call(nextAfter: nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PublicSlotPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PublicSlotPage(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PublicSlotPage call({
    Object? slots = const $CopyWithPlaceholder(),
    Object? nextAfter = const $CopyWithPlaceholder(),
  }) {
    return PublicSlotPage(
      slots: slots == const $CopyWithPlaceholder() || slots == null
          ? _value.slots
          // ignore: cast_nullable_to_non_nullable
          : slots as List<PublicSlot>,
      nextAfter: nextAfter == const $CopyWithPlaceholder()
          ? _value.nextAfter
          // ignore: cast_nullable_to_non_nullable
          : nextAfter as String?,
    );
  }
}

extension $PublicSlotPageCopyWith on PublicSlotPage {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPublicSlotPage.copyWith(...)` or `instanceOfPublicSlotPage.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PublicSlotPageCWProxy get copyWith => _$PublicSlotPageCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PublicSlotPage _$PublicSlotPageFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PublicSlotPage', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['slots', 'nextAfter']);
      final val = PublicSlotPage(
        slots: $checkedConvert(
          'slots',
          (v) => (v as List<dynamic>)
              .map((e) => PublicSlot.fromJson(e as Map<String, dynamic>))
              .toList(),
        ),
        nextAfter: $checkedConvert('nextAfter', (v) => v as String?),
      );
      return val;
    });

Map<String, dynamic> _$PublicSlotPageToJson(PublicSlotPage instance) =>
    <String, dynamic>{
      'slots': instance.slots.map((e) => e.toJson()).toList(),
      'nextAfter': instance.nextAfter,
    };
