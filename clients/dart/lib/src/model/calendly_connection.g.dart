// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'calendly_connection.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$CalendlyConnectionCWProxy {
  CalendlyConnection status(CalendlyConnectionStatusEnum status);

  CalendlyConnection version(int version);

  CalendlyConnection providerName(String? providerName);

  CalendlyConnection providerEmail(String? providerEmail);

  CalendlyConnection connectedAt(int? connectedAt);

  CalendlyConnection authorizationExpiresAt(int? authorizationExpiresAt);

  CalendlyConnection revocationPending(bool revocationPending);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `CalendlyConnection(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// CalendlyConnection(...).copyWith(id: 12, name: "My name")
  /// ```
  CalendlyConnection call({
    CalendlyConnectionStatusEnum status,
    int version,
    String? providerName,
    String? providerEmail,
    int? connectedAt,
    int? authorizationExpiresAt,
    bool revocationPending,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfCalendlyConnection.copyWith(...)` or call `instanceOfCalendlyConnection.copyWith.fieldName(value)` for a single field.
class _$CalendlyConnectionCWProxyImpl implements _$CalendlyConnectionCWProxy {
  const _$CalendlyConnectionCWProxyImpl(this._value);

  final CalendlyConnection _value;

  @override
  CalendlyConnection status(CalendlyConnectionStatusEnum status) =>
      call(status: status);

  @override
  CalendlyConnection version(int version) => call(version: version);

  @override
  CalendlyConnection providerName(String? providerName) =>
      call(providerName: providerName);

  @override
  CalendlyConnection providerEmail(String? providerEmail) =>
      call(providerEmail: providerEmail);

  @override
  CalendlyConnection connectedAt(int? connectedAt) =>
      call(connectedAt: connectedAt);

  @override
  CalendlyConnection authorizationExpiresAt(int? authorizationExpiresAt) =>
      call(authorizationExpiresAt: authorizationExpiresAt);

  @override
  CalendlyConnection revocationPending(bool revocationPending) =>
      call(revocationPending: revocationPending);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `CalendlyConnection(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// CalendlyConnection(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  CalendlyConnection call({
    Object? status = const $CopyWithPlaceholder(),
    Object? version = const $CopyWithPlaceholder(),
    Object? providerName = const $CopyWithPlaceholder(),
    Object? providerEmail = const $CopyWithPlaceholder(),
    Object? connectedAt = const $CopyWithPlaceholder(),
    Object? authorizationExpiresAt = const $CopyWithPlaceholder(),
    Object? revocationPending = const $CopyWithPlaceholder(),
  }) {
    return CalendlyConnection(
      status: status == const $CopyWithPlaceholder() || status == null
          ? _value.status
          // ignore: cast_nullable_to_non_nullable
          : status as CalendlyConnectionStatusEnum,
      version: version == const $CopyWithPlaceholder() || version == null
          ? _value.version
          // ignore: cast_nullable_to_non_nullable
          : version as int,
      providerName: providerName == const $CopyWithPlaceholder()
          ? _value.providerName
          // ignore: cast_nullable_to_non_nullable
          : providerName as String?,
      providerEmail: providerEmail == const $CopyWithPlaceholder()
          ? _value.providerEmail
          // ignore: cast_nullable_to_non_nullable
          : providerEmail as String?,
      connectedAt: connectedAt == const $CopyWithPlaceholder()
          ? _value.connectedAt
          // ignore: cast_nullable_to_non_nullable
          : connectedAt as int?,
      authorizationExpiresAt:
          authorizationExpiresAt == const $CopyWithPlaceholder()
          ? _value.authorizationExpiresAt
          // ignore: cast_nullable_to_non_nullable
          : authorizationExpiresAt as int?,
      revocationPending:
          revocationPending == const $CopyWithPlaceholder() ||
              revocationPending == null
          ? _value.revocationPending
          // ignore: cast_nullable_to_non_nullable
          : revocationPending as bool,
    );
  }
}

extension $CalendlyConnectionCopyWith on CalendlyConnection {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfCalendlyConnection.copyWith(...)` or `instanceOfCalendlyConnection.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$CalendlyConnectionCWProxy get copyWith =>
      _$CalendlyConnectionCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

CalendlyConnection _$CalendlyConnectionFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('CalendlyConnection', json, ($checkedConvert) {
  $checkKeys(
    json,
    requiredKeys: const [
      'status',
      'version',
      'providerName',
      'providerEmail',
      'connectedAt',
      'authorizationExpiresAt',
      'revocationPending',
    ],
  );
  final val = CalendlyConnection(
    status: $checkedConvert(
      'status',
      (v) => $enumDecode(_$CalendlyConnectionStatusEnumEnumMap, v),
    ),
    version: $checkedConvert('version', (v) => (v as num).toInt()),
    providerName: $checkedConvert('providerName', (v) => v as String?),
    providerEmail: $checkedConvert('providerEmail', (v) => v as String?),
    connectedAt: $checkedConvert('connectedAt', (v) => (v as num?)?.toInt()),
    authorizationExpiresAt: $checkedConvert(
      'authorizationExpiresAt',
      (v) => (v as num?)?.toInt(),
    ),
    revocationPending: $checkedConvert('revocationPending', (v) => v as bool),
  );
  return val;
});

Map<String, dynamic> _$CalendlyConnectionToJson(CalendlyConnection instance) =>
    <String, dynamic>{
      'status': _$CalendlyConnectionStatusEnumEnumMap[instance.status]!,
      'version': instance.version,
      'providerName': instance.providerName,
      'providerEmail': instance.providerEmail,
      'connectedAt': instance.connectedAt,
      'authorizationExpiresAt': instance.authorizationExpiresAt,
      'revocationPending': instance.revocationPending,
    };

const _$CalendlyConnectionStatusEnumEnumMap = {
  CalendlyConnectionStatusEnum.notConnected: 'not_connected',
  CalendlyConnectionStatusEnum.authorizing: 'authorizing',
  CalendlyConnectionStatusEnum.pendingConfirmation: 'pending_confirmation',
  CalendlyConnectionStatusEnum.connected: 'connected',
  CalendlyConnectionStatusEnum.reconnectRequired: 'reconnect_required',
};
