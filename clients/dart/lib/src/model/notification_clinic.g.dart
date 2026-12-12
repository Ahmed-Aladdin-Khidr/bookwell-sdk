// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'notification_clinic.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$NotificationClinicCWProxy {
  NotificationClinic clinicId(int clinicId);

  NotificationClinic name(String name);

  NotificationClinic nameAr(String nameAr);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `NotificationClinic(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// NotificationClinic(...).copyWith(id: 12, name: "My name")
  /// ```
  NotificationClinic call({int clinicId, String name, String nameAr});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfNotificationClinic.copyWith(...)` or call `instanceOfNotificationClinic.copyWith.fieldName(value)` for a single field.
class _$NotificationClinicCWProxyImpl implements _$NotificationClinicCWProxy {
  const _$NotificationClinicCWProxyImpl(this._value);

  final NotificationClinic _value;

  @override
  NotificationClinic clinicId(int clinicId) => call(clinicId: clinicId);

  @override
  NotificationClinic name(String name) => call(name: name);

  @override
  NotificationClinic nameAr(String nameAr) => call(nameAr: nameAr);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `NotificationClinic(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// NotificationClinic(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  NotificationClinic call({
    Object? clinicId = const $CopyWithPlaceholder(),
    Object? name = const $CopyWithPlaceholder(),
    Object? nameAr = const $CopyWithPlaceholder(),
  }) {
    return NotificationClinic(
      clinicId: clinicId == const $CopyWithPlaceholder() || clinicId == null
          ? _value.clinicId
          // ignore: cast_nullable_to_non_nullable
          : clinicId as int,
      name: name == const $CopyWithPlaceholder() || name == null
          ? _value.name
          // ignore: cast_nullable_to_non_nullable
          : name as String,
      nameAr: nameAr == const $CopyWithPlaceholder() || nameAr == null
          ? _value.nameAr
          // ignore: cast_nullable_to_non_nullable
          : nameAr as String,
    );
  }
}

extension $NotificationClinicCopyWith on NotificationClinic {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfNotificationClinic.copyWith(...)` or `instanceOfNotificationClinic.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$NotificationClinicCWProxy get copyWith =>
      _$NotificationClinicCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

NotificationClinic _$NotificationClinicFromJson(Map<String, dynamic> json) =>
    $checkedCreate('NotificationClinic', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['clinicId', 'name', 'nameAr']);
      final val = NotificationClinic(
        clinicId: $checkedConvert('clinicId', (v) => (v as num).toInt()),
        name: $checkedConvert('name', (v) => v as String),
        nameAr: $checkedConvert('nameAr', (v) => v as String),
      );
      return val;
    });

Map<String, dynamic> _$NotificationClinicToJson(NotificationClinic instance) =>
    <String, dynamic>{
      'clinicId': instance.clinicId,
      'name': instance.name,
      'nameAr': instance.nameAr,
    };
