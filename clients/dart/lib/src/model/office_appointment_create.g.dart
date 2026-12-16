// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'office_appointment_create.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$OfficeAppointmentCreateCWProxy {
  OfficeAppointmentCreate slotId(String slotId);

  OfficeAppointmentCreate contact(ClinicPatientContact contact);

  OfficeAppointmentCreate confirmBooking(bool confirmBooking);

  OfficeAppointmentCreate confirmPresent(bool confirmPresent);

  OfficeAppointmentCreate requestId(String requestId);

  OfficeAppointmentCreate replacement(ClinicSlotReplacement? replacement);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `OfficeAppointmentCreate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// OfficeAppointmentCreate(...).copyWith(id: 12, name: "My name")
  /// ```
  OfficeAppointmentCreate call({
    String slotId,
    ClinicPatientContact contact,
    bool confirmBooking,
    bool confirmPresent,
    String requestId,
    ClinicSlotReplacement? replacement,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfOfficeAppointmentCreate.copyWith(...)` or call `instanceOfOfficeAppointmentCreate.copyWith.fieldName(value)` for a single field.
class _$OfficeAppointmentCreateCWProxyImpl
    implements _$OfficeAppointmentCreateCWProxy {
  const _$OfficeAppointmentCreateCWProxyImpl(this._value);

  final OfficeAppointmentCreate _value;

  @override
  OfficeAppointmentCreate slotId(String slotId) => call(slotId: slotId);

  @override
  OfficeAppointmentCreate contact(ClinicPatientContact contact) =>
      call(contact: contact);

  @override
  OfficeAppointmentCreate confirmBooking(bool confirmBooking) =>
      call(confirmBooking: confirmBooking);

  @override
  OfficeAppointmentCreate confirmPresent(bool confirmPresent) =>
      call(confirmPresent: confirmPresent);

  @override
  OfficeAppointmentCreate requestId(String requestId) =>
      call(requestId: requestId);

  @override
  OfficeAppointmentCreate replacement(ClinicSlotReplacement? replacement) =>
      call(replacement: replacement);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `OfficeAppointmentCreate(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// OfficeAppointmentCreate(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  OfficeAppointmentCreate call({
    Object? slotId = const $CopyWithPlaceholder(),
    Object? contact = const $CopyWithPlaceholder(),
    Object? confirmBooking = const $CopyWithPlaceholder(),
    Object? confirmPresent = const $CopyWithPlaceholder(),
    Object? requestId = const $CopyWithPlaceholder(),
    Object? replacement = const $CopyWithPlaceholder(),
  }) {
    return OfficeAppointmentCreate(
      slotId: slotId == const $CopyWithPlaceholder() || slotId == null
          ? _value.slotId
          // ignore: cast_nullable_to_non_nullable
          : slotId as String,
      contact: contact == const $CopyWithPlaceholder() || contact == null
          ? _value.contact
          // ignore: cast_nullable_to_non_nullable
          : contact as ClinicPatientContact,
      confirmBooking:
          confirmBooking == const $CopyWithPlaceholder() ||
              confirmBooking == null
          ? _value.confirmBooking
          // ignore: cast_nullable_to_non_nullable
          : confirmBooking as bool,
      confirmPresent:
          confirmPresent == const $CopyWithPlaceholder() ||
              confirmPresent == null
          ? _value.confirmPresent
          // ignore: cast_nullable_to_non_nullable
          : confirmPresent as bool,
      requestId: requestId == const $CopyWithPlaceholder() || requestId == null
          ? _value.requestId
          // ignore: cast_nullable_to_non_nullable
          : requestId as String,
      replacement: replacement == const $CopyWithPlaceholder()
          ? _value.replacement
          // ignore: cast_nullable_to_non_nullable
          : replacement as ClinicSlotReplacement?,
    );
  }
}

extension $OfficeAppointmentCreateCopyWith on OfficeAppointmentCreate {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfOfficeAppointmentCreate.copyWith(...)` or `instanceOfOfficeAppointmentCreate.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$OfficeAppointmentCreateCWProxy get copyWith =>
      _$OfficeAppointmentCreateCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

OfficeAppointmentCreate _$OfficeAppointmentCreateFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('OfficeAppointmentCreate', json, ($checkedConvert) {
  $checkKeys(
    json,
    requiredKeys: const [
      'slotId',
      'contact',
      'confirmBooking',
      'confirmPresent',
      'requestId',
    ],
  );
  final val = OfficeAppointmentCreate(
    slotId: $checkedConvert('slotId', (v) => v as String),
    contact: $checkedConvert(
      'contact',
      (v) => ClinicPatientContact.fromJson(v as Map<String, dynamic>),
    ),
    confirmBooking: $checkedConvert('confirmBooking', (v) => v as bool),
    confirmPresent: $checkedConvert('confirmPresent', (v) => v as bool),
    requestId: $checkedConvert('requestId', (v) => v as String),
    replacement: $checkedConvert(
      'replacement',
      (v) => v == null
          ? null
          : ClinicSlotReplacement.fromJson(v as Map<String, dynamic>),
    ),
  );
  return val;
});

Map<String, dynamic> _$OfficeAppointmentCreateToJson(
  OfficeAppointmentCreate instance,
) => <String, dynamic>{
  'slotId': instance.slotId,
  'contact': instance.contact.toJson(),
  'confirmBooking': instance.confirmBooking,
  'confirmPresent': instance.confirmPresent,
  'requestId': instance.requestId,
  'replacement': ?instance.replacement?.toJson(),
};
