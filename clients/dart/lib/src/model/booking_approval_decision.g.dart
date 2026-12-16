// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'booking_approval_decision.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$BookingApprovalDecisionCWProxy {
  BookingApprovalDecision decision(
    BookingApprovalDecisionDecisionEnum decision,
  );

  BookingApprovalDecision requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `BookingApprovalDecision(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// BookingApprovalDecision(...).copyWith(id: 12, name: "My name")
  /// ```
  BookingApprovalDecision call({
    BookingApprovalDecisionDecisionEnum decision,
    String requestId,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfBookingApprovalDecision.copyWith(...)` or call `instanceOfBookingApprovalDecision.copyWith.fieldName(value)` for a single field.
class _$BookingApprovalDecisionCWProxyImpl
    implements _$BookingApprovalDecisionCWProxy {
  const _$BookingApprovalDecisionCWProxyImpl(this._value);

  final BookingApprovalDecision _value;

  @override
  BookingApprovalDecision decision(
    BookingApprovalDecisionDecisionEnum decision,
  ) => call(decision: decision);

  @override
  BookingApprovalDecision requestId(String requestId) =>
      call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `BookingApprovalDecision(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// BookingApprovalDecision(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  BookingApprovalDecision call({
    Object? decision = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return BookingApprovalDecision(
      decision: decision == const $CopyWithPlaceholder() || decision == null
          ? _value.decision
          // ignore: cast_nullable_to_non_nullable
          : decision as BookingApprovalDecisionDecisionEnum,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
    );
  }
}

extension $BookingApprovalDecisionCopyWith on BookingApprovalDecision {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfBookingApprovalDecision.copyWith(...)` or `instanceOfBookingApprovalDecision.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$BookingApprovalDecisionCWProxy get copyWith =>
      _$BookingApprovalDecisionCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

BookingApprovalDecision _$BookingApprovalDecisionFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('BookingApprovalDecision', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['decision', 'requestId']);
  final val = BookingApprovalDecision(
    decision: $checkedConvert(
      'decision',
      (v) => $enumDecode(_$BookingApprovalDecisionDecisionEnumEnumMap, v),
    ),
    requestId: $checkedConvert('requestId', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$BookingApprovalDecisionToJson(
  BookingApprovalDecision instance,
) => <String, dynamic>{
  'decision': _$BookingApprovalDecisionDecisionEnumEnumMap[instance.decision]!,
  'requestId': instance.requestId,
};

const _$BookingApprovalDecisionDecisionEnumEnumMap = {
  BookingApprovalDecisionDecisionEnum.approve: 'approve',
  BookingApprovalDecisionDecisionEnum.reject: 'reject',
};
