// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'clinic_slot_replacement.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ClinicSlotReplacementCWProxy {
  ClinicSlotReplacement source_(ClinicSlotReplacementSource_Enum source_);

  ClinicSlotReplacement appointmentId(String appointmentId);

  ClinicSlotReplacement confirmReplacement(bool confirmReplacement);

  ClinicSlotReplacement confirmPhoneFollowUp(bool confirmPhoneFollowUp);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicSlotReplacement(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicSlotReplacement(...).copyWith(id: 12, name: "My name")
  /// ```
  ClinicSlotReplacement call({
    ClinicSlotReplacementSource_Enum source_,
    String appointmentId,
    bool confirmReplacement,
    bool confirmPhoneFollowUp,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfClinicSlotReplacement.copyWith(...)` or call `instanceOfClinicSlotReplacement.copyWith.fieldName(value)` for a single field.
class _$ClinicSlotReplacementCWProxyImpl
    implements _$ClinicSlotReplacementCWProxy {
  const _$ClinicSlotReplacementCWProxyImpl(this._value);

  final ClinicSlotReplacement _value;

  @override
  ClinicSlotReplacement source_(ClinicSlotReplacementSource_Enum source_) =>
      call(source_: source_);

  @override
  ClinicSlotReplacement appointmentId(String appointmentId) =>
      call(appointmentId: appointmentId);

  @override
  ClinicSlotReplacement confirmReplacement(bool confirmReplacement) =>
      call(confirmReplacement: confirmReplacement);

  @override
  ClinicSlotReplacement confirmPhoneFollowUp(bool confirmPhoneFollowUp) =>
      call(confirmPhoneFollowUp: confirmPhoneFollowUp);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ClinicSlotReplacement(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ClinicSlotReplacement(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ClinicSlotReplacement call({
    Object? source_ = const $CopyWithPlaceholder(),
    Object? appointmentId = const $CopyWithPlaceholder(),
    Object? confirmReplacement = const $CopyWithPlaceholder(),
    Object? confirmPhoneFollowUp = const $CopyWithPlaceholder(),
  }) {
    return ClinicSlotReplacement(
      source_: source_ == const $CopyWithPlaceholder() || source_ == null
          ? _value.source_
          // ignore: cast_nullable_to_non_nullable
          : source_ as ClinicSlotReplacementSource_Enum,
      appointmentId:
          appointmentId == const $CopyWithPlaceholder() || appointmentId == null
          ? _value.appointmentId
          // ignore: cast_nullable_to_non_nullable
          : appointmentId as String,
      confirmReplacement:
          confirmReplacement == const $CopyWithPlaceholder() ||
              confirmReplacement == null
          ? _value.confirmReplacement
          // ignore: cast_nullable_to_non_nullable
          : confirmReplacement as bool,
      confirmPhoneFollowUp:
          confirmPhoneFollowUp == const $CopyWithPlaceholder() ||
              confirmPhoneFollowUp == null
          ? _value.confirmPhoneFollowUp
          // ignore: cast_nullable_to_non_nullable
          : confirmPhoneFollowUp as bool,
    );
  }
}

extension $ClinicSlotReplacementCopyWith on ClinicSlotReplacement {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfClinicSlotReplacement.copyWith(...)` or `instanceOfClinicSlotReplacement.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ClinicSlotReplacementCWProxy get copyWith =>
      _$ClinicSlotReplacementCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ClinicSlotReplacement _$ClinicSlotReplacementFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('ClinicSlotReplacement', json, ($checkedConvert) {
  $checkKeys(
    json,
    requiredKeys: const [
      'source',
      'appointmentId',
      'confirmReplacement',
      'confirmPhoneFollowUp',
    ],
  );
  final val = ClinicSlotReplacement(
    source_: $checkedConvert(
      'source',
      (v) => $enumDecode(_$ClinicSlotReplacementSource_EnumEnumMap, v),
    ),
    appointmentId: $checkedConvert('appointmentId', (v) => v as String),
    confirmReplacement: $checkedConvert('confirmReplacement', (v) => v as bool),
    confirmPhoneFollowUp: $checkedConvert(
      'confirmPhoneFollowUp',
      (v) => v as bool,
    ),
  );
  return val;
}, fieldKeyMap: const {'source_': 'source'});

Map<String, dynamic> _$ClinicSlotReplacementToJson(
  ClinicSlotReplacement instance,
) => <String, dynamic>{
  'source': _$ClinicSlotReplacementSource_EnumEnumMap[instance.source_]!,
  'appointmentId': instance.appointmentId,
  'confirmReplacement': instance.confirmReplacement,
  'confirmPhoneFollowUp': instance.confirmPhoneFollowUp,
};

const _$ClinicSlotReplacementSource_EnumEnumMap = {
  ClinicSlotReplacementSource_Enum.patient: 'patient',
  ClinicSlotReplacementSource_Enum.office: 'office',
};
