// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'booking_confirmation.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$BookingConfirmationCWProxy {
  BookingConfirmation confirmBooking(bool confirmBooking);

  BookingConfirmation requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `BookingConfirmation(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// BookingConfirmation(...).copyWith(id: 12, name: "My name")
  /// ```
  BookingConfirmation call({bool confirmBooking, String requestId});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfBookingConfirmation.copyWith(...)` or call `instanceOfBookingConfirmation.copyWith.fieldName(value)` for a single field.
class _$BookingConfirmationCWProxyImpl implements _$BookingConfirmationCWProxy {
  const _$BookingConfirmationCWProxyImpl(this._value);

  final BookingConfirmation _value;

  @override
  BookingConfirmation confirmBooking(bool confirmBooking) =>
      call(confirmBooking: confirmBooking);

  @override
  BookingConfirmation requestId(String requestId) => call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `BookingConfirmation(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// BookingConfirmation(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  BookingConfirmation call({
    Object? confirmBooking = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return BookingConfirmation(
      confirmBooking:
          confirmBooking == const $CopyWithPlaceholder() ||
              confirmBooking == null
          ? _value.confirmBooking
          // ignore: cast_nullable_to_non_nullable
          : confirmBooking as bool,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
    );
  }
}

extension $BookingConfirmationCopyWith on BookingConfirmation {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfBookingConfirmation.copyWith(...)` or `instanceOfBookingConfirmation.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$BookingConfirmationCWProxy get copyWith =>
      _$BookingConfirmationCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

BookingConfirmation _$BookingConfirmationFromJson(Map<String, dynamic> json) =>
    $checkedCreate('BookingConfirmation', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['confirmBooking', 'requestId']);
      final val = BookingConfirmation(
        confirmBooking: $checkedConvert('confirmBooking', (v) => v as bool),
        requestId: $checkedConvert('requestId', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$BookingConfirmationToJson(
  BookingConfirmation instance,
) => <String, dynamic>{
  'confirmBooking': instance.confirmBooking,
  'requestId': instance.requestId,
};
