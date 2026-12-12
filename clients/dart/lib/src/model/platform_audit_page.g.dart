// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'platform_audit_page.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$PlatformAuditPageCWProxy {
  PlatformAuditPage entries(List<PlatformAuditEntry> entries);

  PlatformAuditPage nextAfter(int? nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformAuditPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformAuditPage(...).copyWith(id: 12, name: "My name")
  /// ```
  PlatformAuditPage call({List<PlatformAuditEntry> entries, int? nextAfter});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfPlatformAuditPage.copyWith(...)` or call `instanceOfPlatformAuditPage.copyWith.fieldName(value)` for a single field.
class _$PlatformAuditPageCWProxyImpl implements _$PlatformAuditPageCWProxy {
  const _$PlatformAuditPageCWProxyImpl(this._value);

  final PlatformAuditPage _value;

  @override
  PlatformAuditPage entries(List<PlatformAuditEntry> entries) =>
      call(entries: entries);

  @override
  PlatformAuditPage nextAfter(int? nextAfter) => call(nextAfter: nextAfter);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `PlatformAuditPage(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// PlatformAuditPage(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  PlatformAuditPage call({
    Object? entries = const $CopyWithPlaceholder(),
    Object? nextAfter = const $CopyWithPlaceholder(),
  }) {
    return PlatformAuditPage(
      entries: entries == const $CopyWithPlaceholder() || entries == null
          ? _value.entries
          // ignore: cast_nullable_to_non_nullable
          : entries as List<PlatformAuditEntry>,
      nextAfter: nextAfter == const $CopyWithPlaceholder()
          ? _value.nextAfter
          // ignore: cast_nullable_to_non_nullable
          : nextAfter as int?,
    );
  }
}

extension $PlatformAuditPageCopyWith on PlatformAuditPage {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfPlatformAuditPage.copyWith(...)` or `instanceOfPlatformAuditPage.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$PlatformAuditPageCWProxy get copyWith =>
      _$PlatformAuditPageCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

PlatformAuditPage _$PlatformAuditPageFromJson(Map<String, dynamic> json) =>
    $checkedCreate('PlatformAuditPage', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['entries', 'nextAfter']);
      final val = PlatformAuditPage(
        entries: $checkedConvert(
          'entries',
          (v) => (v as List<dynamic>)
              .map(
                (e) => PlatformAuditEntry.fromJson(e as Map<String, dynamic>),
              )
              .toList(),
        ),
        nextAfter: $checkedConvert('nextAfter', (v) => (v as num?)?.toInt()),
      );
      return val;
    });

Map<String, dynamic> _$PlatformAuditPageToJson(PlatformAuditPage instance) =>
    <String, dynamic>{
      'entries': instance.entries.map((e) => e.toJson()).toList(),
      'nextAfter': instance.nextAfter,
    };
