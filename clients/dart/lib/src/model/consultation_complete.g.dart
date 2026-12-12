// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'consultation_complete.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$ConsultationCompleteCWProxy {
  ConsultationComplete confirmComplete(bool confirmComplete);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ConsultationComplete(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ConsultationComplete(...).copyWith(id: 12, name: "My name")
  /// ```
  ConsultationComplete call({bool confirmComplete});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfConsultationComplete.copyWith(...)` or call `instanceOfConsultationComplete.copyWith.fieldName(value)` for a single field.
class _$ConsultationCompleteCWProxyImpl
    implements _$ConsultationCompleteCWProxy {
  const _$ConsultationCompleteCWProxyImpl(this._value);

  final ConsultationComplete _value;

  @override
  ConsultationComplete confirmComplete(bool confirmComplete) =>
      call(confirmComplete: confirmComplete);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `ConsultationComplete(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// ConsultationComplete(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  ConsultationComplete call({
    Object? confirmComplete = const $CopyWithPlaceholder(),
  }) {
    return ConsultationComplete(
      confirmComplete:
          confirmComplete == const $CopyWithPlaceholder() ||
              confirmComplete == null
          ? _value.confirmComplete
          // ignore: cast_nullable_to_non_nullable
          : confirmComplete as bool,
    );
  }
}

extension $ConsultationCompleteCopyWith on ConsultationComplete {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfConsultationComplete.copyWith(...)` or `instanceOfConsultationComplete.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$ConsultationCompleteCWProxy get copyWith =>
      _$ConsultationCompleteCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ConsultationComplete _$ConsultationCompleteFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('ConsultationComplete', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['confirmComplete']);
  final val = ConsultationComplete(
    confirmComplete: $checkedConvert('confirmComplete', (v) => v as bool),
  );
  return val;
});

Map<String, dynamic> _$ConsultationCompleteToJson(
  ConsultationComplete instance,
) => <String, dynamic>{'confirmComplete': instance.confirmComplete};
