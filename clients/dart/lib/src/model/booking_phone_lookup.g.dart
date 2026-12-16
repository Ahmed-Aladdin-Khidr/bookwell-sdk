// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'booking_phone_lookup.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$BookingPhoneLookupCWProxy {
  BookingPhoneLookup phone(String phone);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `BookingPhoneLookup(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// BookingPhoneLookup(...).copyWith(id: 12, name: "My name")
  /// ```
  BookingPhoneLookup call({String phone});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfBookingPhoneLookup.copyWith(...)` or call `instanceOfBookingPhoneLookup.copyWith.fieldName(value)` for a single field.
class _$BookingPhoneLookupCWProxyImpl implements _$BookingPhoneLookupCWProxy {
  const _$BookingPhoneLookupCWProxyImpl(this._value);

  final BookingPhoneLookup _value;

  @override
  BookingPhoneLookup phone(String phone) => call(phone: phone);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `BookingPhoneLookup(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// BookingPhoneLookup(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  BookingPhoneLookup call({Object? phone = const $CopyWithPlaceholder()}) {
    return BookingPhoneLookup(
      phone: phone == const $CopyWithPlaceholder() || phone == null
          ? _value.phone
          // ignore: cast_nullable_to_non_nullable
          : phone as String,
    );
  }
}

extension $BookingPhoneLookupCopyWith on BookingPhoneLookup {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfBookingPhoneLookup.copyWith(...)` or `instanceOfBookingPhoneLookup.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$BookingPhoneLookupCWProxy get copyWith =>
      _$BookingPhoneLookupCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

BookingPhoneLookup _$BookingPhoneLookupFromJson(Map<String, dynamic> json) =>
    $checkedCreate('BookingPhoneLookup', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['phone']);
      final val = BookingPhoneLookup(
        phone: $checkedConvert('phone', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$BookingPhoneLookupToJson(BookingPhoneLookup instance) =>
    <String, dynamic>{'phone': instance.phone};
