// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'appointment_create.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AppointmentCreateCWProxy {
  AppointmentCreate slotId(String slotId);

  AppointmentCreate confirmClinicAccess(bool confirmClinicAccess);

  AppointmentCreate requestId(String requestId);

  AppointmentCreate patientName(String patientName);

  AppointmentCreate patientPhone(String patientPhone);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AppointmentCreate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AppointmentCreate(...).copyWith(id: 12, name: "My name")
  /// ```
  AppointmentCreate call({
    String slotId,
    bool confirmClinicAccess,
    String requestId,
    String patientName,
    String patientPhone,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAppointmentCreate.copyWith(...)` or call `instanceOfAppointmentCreate.copyWith.fieldName(value)` for a single field.
class _$AppointmentCreateCWProxyImpl implements _$AppointmentCreateCWProxy {
  const _$AppointmentCreateCWProxyImpl(this._value);

  final AppointmentCreate _value;

  @override
  AppointmentCreate slotId(String slotId) => call(slotId: slotId);

  @override
  AppointmentCreate confirmClinicAccess(bool confirmClinicAccess) =>
      call(confirmClinicAccess: confirmClinicAccess);

  @override
  AppointmentCreate requestId(String requestId) => call(requestId: requestId);

  @override
  AppointmentCreate patientName(String patientName) =>
      call(patientName: patientName);

  @override
  AppointmentCreate patientPhone(String patientPhone) =>
      call(patientPhone: patientPhone);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AppointmentCreate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AppointmentCreate(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AppointmentCreate call({
    Object? slotId = const $CopyWithPlaceholder(),
    Object? confirmClinicAccess = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
    Object? patientName = const $CopyWithPlaceholder(),
    Object? patientPhone = const $CopyWithPlaceholder(),
  }) {
    return AppointmentCreate(
      slotId: slotId == const $CopyWithPlaceholder() || slotId == null
          ? _value.slotId
          // ignore: cast_nullable_to_non_nullable
          : slotId as String,
      confirmClinicAccess:
          confirmClinicAccess == const $CopyWithPlaceholder() ||
              confirmClinicAccess == null
          ? _value.confirmClinicAccess
          // ignore: cast_nullable_to_non_nullable
          : confirmClinicAccess as bool,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
      patientName:
          patientName == const $CopyWithPlaceholder() || patientName == null
          ? _value.patientName
          // ignore: cast_nullable_to_non_nullable
          : patientName as String,
      patientPhone:
          patientPhone == const $CopyWithPlaceholder() || patientPhone == null
          ? _value.patientPhone
          // ignore: cast_nullable_to_non_nullable
          : patientPhone as String,
    );
  }
}

extension $AppointmentCreateCopyWith on AppointmentCreate {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAppointmentCreate.copyWith(...)` or `instanceOfAppointmentCreate.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AppointmentCreateCWProxy get copyWith =>
      _$AppointmentCreateCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AppointmentCreate _$AppointmentCreateFromJson(Map<String, dynamic> json) =>
    $checkedCreate('AppointmentCreate', json, ($checkedConvert) {
      $checkKeys(
        json,
        requiredKeys: const [
          'slotId',
          'confirmClinicAccess',
          'requestId',
          'patientName',
          'patientPhone',
        ],
      );
      final val = AppointmentCreate(
        slotId: $checkedConvert('slotId', (v) => v as String),
        confirmClinicAccess: $checkedConvert(
          'confirmClinicAccess',
          (v) => v as bool,
        ),
        requestId: $checkedConvert('requestId', (v) => v as String),
        patientName: $checkedConvert('patientName', (v) => v as String),
        patientPhone: $checkedConvert('patientPhone', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$AppointmentCreateToJson(AppointmentCreate instance) =>
    <String, dynamic>{
      'slotId': instance.slotId,
      'confirmClinicAccess': instance.confirmClinicAccess,
      'requestId': instance.requestId,
      'patientName': instance.patientName,
      'patientPhone': instance.patientPhone,
    };
