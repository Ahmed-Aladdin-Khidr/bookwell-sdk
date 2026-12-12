// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'platform_clinic_page.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PlatformClinicPageCWProxy {
  PlatformClinicPage clinics(List<PlatformClinic> clinics);

  PlatformClinicPage nextAfter(int? nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformClinicPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformClinicPage(...).copyWith(id: 12, name: "My name")
  /// ```
  PlatformClinicPage call({List<PlatformClinic> clinics, int? nextAfter});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPlatformClinicPage.copyWith(...)` or call `instanceOfPlatformClinicPage.copyWith.fieldName(value)` for a single field.
class _$PlatformClinicPageCWProxyImpl implements _$PlatformClinicPageCWProxy {
  const _$PlatformClinicPageCWProxyImpl(this._value);

  final PlatformClinicPage _value;

  @override
  PlatformClinicPage clinics(List<PlatformClinic> clinics) =>
      call(clinics: clinics);

  @override
  PlatformClinicPage nextAfter(int? nextAfter) => call(nextAfter: nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformClinicPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformClinicPage(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PlatformClinicPage call({
    Object? clinics = const $CopyWithPlaceholder(),
    Object? nextAfter = const $CopyWithPlaceholder(),
  }) {
    return PlatformClinicPage(
      clinics: clinics == const $CopyWithPlaceholder() || clinics == null
          ? _value.clinics
          // ignore: cast_nullable_to_non_nullable
          : clinics as List<PlatformClinic>,
      nextAfter: nextAfter == const $CopyWithPlaceholder()
          ? _value.nextAfter
          // ignore: cast_nullable_to_non_nullable
          : nextAfter as int?,
    );
  }
}

extension $PlatformClinicPageCopyWith on PlatformClinicPage {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPlatformClinicPage.copyWith(...)` or `instanceOfPlatformClinicPage.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PlatformClinicPageCWProxy get copyWith =>
      _$PlatformClinicPageCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PlatformClinicPage _$PlatformClinicPageFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PlatformClinicPage', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['clinics', 'nextAfter']);
      final val = PlatformClinicPage(
        clinics: $checkedConvert(
          'clinics',
          (v) => (v as List<dynamic>)
              .map((e) => PlatformClinic.fromJson(e as Map<String, dynamic>))
              .toList(),
        ),
        nextAfter: $checkedConvert('nextAfter', (v) => (v as num?)?.toInt()),
      );
      return val;
    });

Map<String, dynamic> _$PlatformClinicPageToJson(PlatformClinicPage instance) =>
    <String, dynamic>{
      'clinics': instance.clinics.map((e) => e.toJson()).toList(),
      'nextAfter': instance.nextAfter,
    };
