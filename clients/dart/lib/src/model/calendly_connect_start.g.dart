// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'calendly_connect_start.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$CalendlyConnectStartCWProxy {
  CalendlyConnectStart confirmConnect(bool confirmConnect);

  CalendlyConnectStart requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `CalendlyConnectStart(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// CalendlyConnectStart(...).copyWith(id: 12, name: "My name")
  /// ```
  CalendlyConnectStart call({bool confirmConnect, String requestId});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfCalendlyConnectStart.copyWith(...)` or call `instanceOfCalendlyConnectStart.copyWith.fieldName(value)` for a single field.
class _$CalendlyConnectStartCWProxyImpl
    implements _$CalendlyConnectStartCWProxy {
  const _$CalendlyConnectStartCWProxyImpl(this._value);

  final CalendlyConnectStart _value;

  @override
  CalendlyConnectStart confirmConnect(bool confirmConnect) =>
      call(confirmConnect: confirmConnect);

  @override
  CalendlyConnectStart requestId(String requestId) =>
      call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `CalendlyConnectStart(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// CalendlyConnectStart(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  CalendlyConnectStart call({
    Object? confirmConnect = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return CalendlyConnectStart(
      confirmConnect:
          confirmConnect == const $CopyWithPlaceholder() ||
              confirmConnect == null
          ? _value.confirmConnect
          // ignore: cast_nullable_to_non_nullable
          : confirmConnect as bool,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
    );
  }
}

extension $CalendlyConnectStartCopyWith on CalendlyConnectStart {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfCalendlyConnectStart.copyWith(...)` or `instanceOfCalendlyConnectStart.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$CalendlyConnectStartCWProxy get copyWith =>
      _$CalendlyConnectStartCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

CalendlyConnectStart _$CalendlyConnectStartFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('CalendlyConnectStart', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['confirmConnect', 'requestId']);
  final val = CalendlyConnectStart(
    confirmConnect: $checkedConvert('confirmConnect', (v) => v as bool),
    requestId: $checkedConvert('requestId', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$CalendlyConnectStartToJson(
  CalendlyConnectStart instance,
) => <String, dynamic>{
  'confirmConnect': instance.confirmConnect,
  'requestId': instance.requestId,
};
