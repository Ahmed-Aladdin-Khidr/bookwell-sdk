// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'consultation_start.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ConsultationStartCWProxy {
  ConsultationStart confirmStart(bool confirmStart);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ConsultationStart(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ConsultationStart(...).copyWith(id: 12, name: "My name")
  /// ```
  ConsultationStart call({bool confirmStart});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfConsultationStart.copyWith(...)` or call `instanceOfConsultationStart.copyWith.fieldName(value)` for a single field.
class _$ConsultationStartCWProxyImpl implements _$ConsultationStartCWProxy {
  const _$ConsultationStartCWProxyImpl(this._value);

  final ConsultationStart _value;

  @override
  ConsultationStart confirmStart(bool confirmStart) =>
      call(confirmStart: confirmStart);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ConsultationStart(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ConsultationStart(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ConsultationStart call({
    Object? confirmStart = const $CopyWithPlaceholder(),
  }) {
    return ConsultationStart(
      confirmStart:
          confirmStart == const $CopyWithPlaceholder() || confirmStart == null
          ? _value.confirmStart
          // ignore: cast_nullable_to_non_nullable
          : confirmStart as bool,
    );
  }
}

extension $ConsultationStartCopyWith on ConsultationStart {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfConsultationStart.copyWith(...)` or `instanceOfConsultationStart.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ConsultationStartCWProxy get copyWith =>
      _$ConsultationStartCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ConsultationStart _$ConsultationStartFromJson(Map<String, dynamic> json) =>
    $checkedCreate('ConsultationStart', json, ($checkedConvert) {
      $checkKeys(json, requiredKeys: const ['confirmStart']);
      final val = ConsultationStart(
        confirmStart: $checkedConvert('confirmStart', (v) => v as bool),
      );
      return val;
    });

Map<String, dynamic> _$ConsultationStartToJson(ConsultationStart instance) =>
    <String, dynamic>{'confirmStart': instance.confirmStart};
