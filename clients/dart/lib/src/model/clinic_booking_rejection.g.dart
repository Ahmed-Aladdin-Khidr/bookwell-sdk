// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'clinic_booking_rejection.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ClinicBookingRejectionCWProxy {
  ClinicBookingRejection confirmPhoneFollowUp(bool confirmPhoneFollowUp);

  ClinicBookingRejection requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicBookingRejection(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicBookingRejection(...).copyWith(id: 12, name: "My name")
  /// ```
  ClinicBookingRejection call({bool confirmPhoneFollowUp, String requestId});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfClinicBookingRejection.copyWith(...)` or call `instanceOfClinicBookingRejection.copyWith.fieldName(value)` for a single field.
class _$ClinicBookingRejectionCWProxyImpl
    implements _$ClinicBookingRejectionCWProxy {
  const _$ClinicBookingRejectionCWProxyImpl(this._value);

  final ClinicBookingRejection _value;

  @override
  ClinicBookingRejection confirmPhoneFollowUp(bool confirmPhoneFollowUp) =>
      call(confirmPhoneFollowUp: confirmPhoneFollowUp);

  @override
  ClinicBookingRejection requestId(String requestId) =>
      call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicBookingRejection(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicBookingRejection(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ClinicBookingRejection call({
    Object? confirmPhoneFollowUp = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return ClinicBookingRejection(
      confirmPhoneFollowUp:
          confirmPhoneFollowUp == const $CopyWithPlaceholder() ||
              confirmPhoneFollowUp == null
          ? _value.confirmPhoneFollowUp
          // ignore: cast_nullable_to_non_nullable
          : confirmPhoneFollowUp as bool,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
    );
  }
}

extension $ClinicBookingRejectionCopyWith on ClinicBookingRejection {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfClinicBookingRejection.copyWith(...)` or `instanceOfClinicBookingRejection.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ClinicBookingRejectionCWProxy get copyWith =>
      _$ClinicBookingRejectionCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ClinicBookingRejection _$ClinicBookingRejectionFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('ClinicBookingRejection', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['confirmPhoneFollowUp', 'requestId']);
  final val = ClinicBookingRejection(
    confirmPhoneFollowUp: $checkedConvert(
      'confirmPhoneFollowUp',
      (v) => v as bool,
    ),
    requestId: $checkedConvert('requestId', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$ClinicBookingRejectionToJson(
  ClinicBookingRejection instance,
) => <String, dynamic>{
  'confirmPhoneFollowUp': instance.confirmPhoneFollowUp,
  'requestId': instance.requestId,
};
