// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'arrival_request.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ArrivalRequestCWProxy {
  ArrivalRequest confirmPresent(bool confirmPresent);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ArrivalRequest(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ArrivalRequest(...).copyWith(id: 12, name: "My name")
  /// ```
  ArrivalRequest call({bool confirmPresent});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfArrivalRequest.copyWith(...)` or call `instanceOfArrivalRequest.copyWith.fieldName(value)` for a single field.
class _$ArrivalRequestCWProxyImpl implements _$ArrivalRequestCWProxy {
  const _$ArrivalRequestCWProxyImpl(this._value);

  final ArrivalRequest _value;

  @override
  ArrivalRequest confirmPresent(bool confirmPresent) =>
      call(confirmPresent: confirmPresent);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ArrivalRequest(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ArrivalRequest(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ArrivalRequest call({Object? confirmPresent = const $CopyWithPlaceholder()}) {
    return ArrivalRequest(
      confirmPresent:
          confirmPresent == const $CopyWithPlaceholder() ||
              confirmPresent == null
          ? _value.confirmPresent
          // ignore: cast_nullable_to_non_nullable
          : confirmPresent as bool,
    );
  }
}

extension $ArrivalRequestCopyWith on ArrivalRequest {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfArrivalRequest.copyWith(...)` or `instanceOfArrivalRequest.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ArrivalRequestCWProxy get copyWith => _$ArrivalRequestCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ArrivalRequest _$ArrivalRequestFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ArrivalRequest', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['confirmPresent']);
      final val = ArrivalRequest(
        confirmPresent: $checkedConvert('confirmPresent', (v) => v as bool),
      );
      return val;
    });

Map<String, dynamic> _$ArrivalRequestToJson(ArrivalRequest instance) =>
    <String, dynamic>{'confirmPresent': instance.confirmPresent};
