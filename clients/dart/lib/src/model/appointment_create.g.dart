// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'appointment_create.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AppointmentCreateCWProxy {
  AppointmentCreate slotId(String slotId);

  AppointmentCreate confirmClinicAccess(bool confirmClinicAccess);

  AppointmentCreate confirmClinicApproval(bool confirmClinicApproval);

  AppointmentCreate patientPhone(String patientPhone);

  AppointmentCreate patientName(String? patientName);

  AppointmentCreate requestId(String requestId);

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
    bool confirmClinicApproval,
    String patientPhone,
    String? patientName,
    String requestId,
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
  AppointmentCreate confirmClinicApproval(bool confirmClinicApproval) =>
      call(confirmClinicApproval: confirmClinicApproval);

  @override
  AppointmentCreate patientPhone(String patientPhone) =>
      call(patientPhone: patientPhone);

  @override
  AppointmentCreate patientName(String? patientName) =>
      call(patientName: patientName);

  @override
  AppointmentCreate requestId(String requestId) => call(requestId: requestId);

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
    Object? confirmClinicApproval = const $CopyWithPlaceholder(),
    Object? patientPhone = const $CopyWithPlaceholder(),
    Object? patientName = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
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
      confirmClinicApproval:
          confirmClinicApproval == const $CopyWithPlaceholder() ||
              confirmClinicApproval == null
          ? _value.confirmClinicApproval
          // ignore: cast_nullable_to_non_nullable
          : confirmClinicApproval as bool,
      patientPhone:
          patientPhone == const $CopyWithPlaceholder() || patientPhone == null
          ? _value.patientPhone
          // ignore: cast_nullable_to_non_nullable
          : patientPhone as String,
      patientName: patientName == const $CopyWithPlaceholder()
          ? _value.patientName
          // ignore: cast_nullable_to_non_nullable
          : patientName as String?,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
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
          'confirmClinicApproval',
          'patientPhone',
          'requestId',
        ],
      );
      final val = AppointmentCreate(
        slotId: $checkedConvert('slotId', (v) => v as String),
        confirmClinicAccess: $checkedConvert(
          'confirmClinicAccess',
          (v) => v as bool,
        ),
        confirmClinicApproval: $checkedConvert(
          'confirmClinicApproval',
          (v) => v as bool,
        ),
        patientPhone: $checkedConvert('patientPhone', (v) => v as String),
        patientName: $checkedConvert('patientName', (v) => v as String?),
        requestId: $checkedConvert('requestId', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$AppointmentCreateToJson(AppointmentCreate instance) =>
    <String, dynamic>{
      'slotId': instance.slotId,
      'confirmClinicAccess': instance.confirmClinicAccess,
      'confirmClinicApproval': instance.confirmClinicApproval,
      'patientPhone': instance.patientPhone,
      'patientName': ?instance.patientName,
      'requestId': instance.requestId,
    };
