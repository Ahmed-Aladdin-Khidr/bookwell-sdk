// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'directory_page.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$DirectoryPageCWProxy {
  DirectoryPage clinics(List<PublicClinicSummary> clinics);

  DirectoryPage nextAfter(int? nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `DirectoryPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// DirectoryPage(...).copyWith(id: 12, name: "My name")
  /// ```
  DirectoryPage call({List<PublicClinicSummary> clinics, int? nextAfter});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfDirectoryPage.copyWith(...)` or call `instanceOfDirectoryPage.copyWith.fieldName(value)` for a single field.
class _$DirectoryPageCWProxyImpl implements _$DirectoryPageCWProxy {
  const _$DirectoryPageCWProxyImpl(this._value);

  final DirectoryPage _value;

  @override
  DirectoryPage clinics(List<PublicClinicSummary> clinics) =>
      call(clinics: clinics);

  @override
  DirectoryPage nextAfter(int? nextAfter) => call(nextAfter: nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `DirectoryPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// DirectoryPage(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  DirectoryPage call({
    Object? clinics = const $CopyWithPlaceholder(),
    Object? nextAfter = const $CopyWithPlaceholder(),
  }) {
    return DirectoryPage(
      clinics: clinics == const $CopyWithPlaceholder() || clinics == null
          ? _value.clinics
          // ignore: cast_nullable_to_non_nullable
          : clinics as List<PublicClinicSummary>,
      nextAfter: nextAfter == const $CopyWithPlaceholder()
          ? _value.nextAfter
          // ignore: cast_nullable_to_non_nullable
          : nextAfter as int?,
    );
  }
}

extension $DirectoryPageCopyWith on DirectoryPage {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfDirectoryPage.copyWith(...)` or `instanceOfDirectoryPage.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$DirectoryPageCWProxy get copyWith => _$DirectoryPageCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

DirectoryPage _$DirectoryPageFromJson(Map<String, dynamic> json) =>
    $checkedCreate('DirectoryPage', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['clinics', 'nextAfter']);
      final val = DirectoryPage(
        clinics: $checkedConvert(
          'clinics',
          (v) => (v as List<dynamic>)
              .map(
                (e) => PublicClinicSummary.fromJson(e as Map<String, dynamic>),
              )
              .toList(),
        ),
        nextAfter: $checkedConvert('nextAfter', (v) => (v as num?)?.toInt()),
      );
      return val;
    });

Map<String, dynamic> _$DirectoryPageToJson(DirectoryPage instance) =>
    <String, dynamic>{
      'clinics': instance.clinics.map((e) => e.toJson()).toList(),
      'nextAfter': instance.nextAfter,
    };
