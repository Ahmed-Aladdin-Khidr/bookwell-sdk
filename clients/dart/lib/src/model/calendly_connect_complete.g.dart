// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'calendly_connect_complete.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$CalendlyConnectCompleteCWProxy {
  CalendlyConnectComplete confirmConnection(bool confirmConnection);

  CalendlyConnectComplete requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `CalendlyConnectComplete(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// CalendlyConnectComplete(...).copyWith(id: 12, name: "My name")
  /// ```
  CalendlyConnectComplete call({bool confirmConnection, String requestId});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfCalendlyConnectComplete.copyWith(...)` or call `instanceOfCalendlyConnectComplete.copyWith.fieldName(value)` for a single field.
class _$CalendlyConnectCompleteCWProxyImpl
    implements _$CalendlyConnectCompleteCWProxy {
  const _$CalendlyConnectCompleteCWProxyImpl(this._value);

  final CalendlyConnectComplete _value;

  @override
  CalendlyConnectComplete confirmConnection(bool confirmConnection) =>
      call(confirmConnection: confirmConnection);

  @override
  CalendlyConnectComplete requestId(String requestId) =>
      call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `CalendlyConnectComplete(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// CalendlyConnectComplete(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  CalendlyConnectComplete call({
    Object? confirmConnection = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return CalendlyConnectComplete(
      confirmConnection:
          confirmConnection == const $CopyWithPlaceholder() ||
              confirmConnection == null
          ? _value.confirmConnection
          // ignore: cast_nullable_to_non_nullable
          : confirmConnection as bool,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
    );
  }
}

extension $CalendlyConnectCompleteCopyWith on CalendlyConnectComplete {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfCalendlyConnectComplete.copyWith(...)` or `instanceOfCalendlyConnectComplete.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$CalendlyConnectCompleteCWProxy get copyWith =>
      _$CalendlyConnectCompleteCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

CalendlyConnectComplete _$CalendlyConnectCompleteFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('CalendlyConnectComplete', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['confirmConnection', 'requestId']);
  final val = CalendlyConnectComplete(
    confirmConnection: $checkedConvert('confirmConnection', (v) => v as bool),
    requestId: $checkedConvert('requestId', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$CalendlyConnectCompleteToJson(
  CalendlyConnectComplete instance,
) => <String, dynamic>{
  'confirmConnection': instance.confirmConnection,
  'requestId': instance.requestId,
};
