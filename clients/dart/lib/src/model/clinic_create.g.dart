// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'clinic_create.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ClinicCreateCWProxy {
  ClinicCreate name(String name);

  ClinicCreate timezone(String timezone);

  ClinicCreate requestId(String requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicCreate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicCreate(...).copyWith(id: 12, name: "My name")
  /// ```
  ClinicCreate call({String name, String timezone, String requestId});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfClinicCreate.copyWith(...)` or call `instanceOfClinicCreate.copyWith.fieldName(value)` for a single field.
class _$ClinicCreateCWProxyImpl implements _$ClinicCreateCWProxy {
  const _$ClinicCreateCWProxyImpl(this._value);

  final ClinicCreate _value;

  @override
  ClinicCreate name(String name) => call(name: name);

  @override
  ClinicCreate timezone(String timezone) => call(timezone: timezone);

  @override
  ClinicCreate requestId(String requestId) => call(requestId: requestId);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicCreate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicCreate(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ClinicCreate call({
    Object? name = const $CopyWithPlaceholder(),
    Object? timezone = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
  }) {
    return ClinicCreate(
      name: name == const $CopyWithPlaceholder() || name == null
          ? _value.name
          // ignore: cast_nullable_to_non_nullable
          : name as String,
      timezone: timezone == const $CopyWithPlaceholder() || timezone == null
          ? _value.timezone
          // ignore: cast_nullable_to_non_nullable
          : timezone as String,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
    );
  }
}

extension $ClinicCreateCopyWith on ClinicCreate {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfClinicCreate.copyWith(...)` or `instanceOfClinicCreate.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ClinicCreateCWProxy get copyWith => _$ClinicCreateCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ClinicCreate _$ClinicCreateFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ClinicCreate', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['name', 'timezone', 'requestId']);
      final val = ClinicCreate(
        name: $checkedConvert('name', (v) => v as String),
        timezone: $checkedConvert('timezone', (v) => v as String),
        requestId: $checkedConvert('requestId', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$ClinicCreateToJson(ClinicCreate instance) =>
    <String, dynamic>{
      'name': instance.name,
      'timezone': instance.timezone,
      'requestId': instance.requestId,
    };
