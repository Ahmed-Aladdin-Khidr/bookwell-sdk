// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'calendly_disconnect.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$CalendlyDisconnectCWProxy {
  CalendlyDisconnect confirmDisconnect(bool confirmDisconnect);

  CalendlyDisconnect expectedVersion(int expectedVersion);

  CalendlyDisconnect requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `CalendlyDisconnect(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// CalendlyDisconnect(...).copyWith(id: 12, name: "My name")
  /// ```
  CalendlyDisconnect call({
    bool confirmDisconnect,
    int expectedVersion,
    String requestId,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfCalendlyDisconnect.copyWith(...)` or call `instanceOfCalendlyDisconnect.copyWith.fieldName(value)` for a single field.
class _$CalendlyDisconnectCWProxyImpl implements _$CalendlyDisconnectCWProxy {
  const _$CalendlyDisconnectCWProxyImpl(this._value);

  final CalendlyDisconnect _value;

  @override
  CalendlyDisconnect confirmDisconnect(bool confirmDisconnect) =>
      call(confirmDisconnect: confirmDisconnect);

  @override
  CalendlyDisconnect expectedVersion(int expectedVersion) =>
      call(expectedVersion: expectedVersion);

  @override
  CalendlyDisconnect requestId(String requestId) => call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `CalendlyDisconnect(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// CalendlyDisconnect(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  CalendlyDisconnect call({
    Object? confirmDisconnect = const $CopyWithPlaceholder(),
    Object? expectedVersion = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return CalendlyDisconnect(
      confirmDisconnect:
          confirmDisconnect == const $CopyWithPlaceholder() ||
              confirmDisconnect == null
          ? _value.confirmDisconnect
          // ignore: cast_nullable_to_non_nullable
          : confirmDisconnect as bool,
      expectedVersion:
          expectedVersion == const $CopyWithPlaceholder() ||
              expectedVersion == null
          ? _value.expectedVersion
          // ignore: cast_nullable_to_non_nullable
          : expectedVersion as int,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
    );
  }
}

extension $CalendlyDisconnectCopyWith on CalendlyDisconnect {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfCalendlyDisconnect.copyWith(...)` or `instanceOfCalendlyDisconnect.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$CalendlyDisconnectCWProxy get copyWith =>
      _$CalendlyDisconnectCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

CalendlyDisconnect _$CalendlyDisconnectFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('CalendlyDisconnect', json, ($checkedConvert) {
  $checkKeys(
    json,
    requiredKeys: const ['confirmDisconnect', 'expectedVersion', 'requestId'],
  );
  final val = CalendlyDisconnect(
    confirmDisconnect: $checkedConvert('confirmDisconnect', (v) => v as bool),
    expectedVersion: $checkedConvert(
      'expectedVersion',
      (v) => (v as num).toInt(),
    ),
    requestId: $checkedConvert('requestId', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$CalendlyDisconnectToJson(CalendlyDisconnect instance) =>
    <String, dynamic>{
      'confirmDisconnect': instance.confirmDisconnect,
      'expectedVersion': instance.expectedVersion,
      'requestId': instance.requestId,
    };
