// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'ai_prepare_booking_arguments.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AiPrepareBookingArgumentsCWProxy {
  AiPrepareBookingArguments slotRef(String slotRef);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiPrepareBookingArguments(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiPrepareBookingArguments(...).copyWith(id: 12, name: "My name")
  /// ```
  AiPrepareBookingArguments call({String slotRef});
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAiPrepareBookingArguments.copyWith(...)` or call `instanceOfAiPrepareBookingArguments.copyWith.fieldName(value)` for a single field.
class _$AiPrepareBookingArgumentsCWProxyImpl
    implements _$AiPrepareBookingArgumentsCWProxy {
  const _$AiPrepareBookingArgumentsCWProxyImpl(this._value);

  final AiPrepareBookingArguments _value;

  @override
  AiPrepareBookingArguments slotRef(String slotRef) => call(slotRef: slotRef);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiPrepareBookingArguments(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiPrepareBookingArguments(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AiPrepareBookingArguments call({
    Object? slotRef = const $CopyWithPlaceholder(),
  }) {
    return AiPrepareBookingArguments(
      slotRef: slotRef == const $CopyWithPlaceholder() || slotRef == null
          ? _value.slotRef
          // ignore: cast_nullable_to_non_nullable
          : slotRef as String,
    );
  }
}

extension $AiPrepareBookingArgumentsCopyWith on AiPrepareBookingArguments {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAiPrepareBookingArguments.copyWith(...)` or `instanceOfAiPrepareBookingArguments.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AiPrepareBookingArgumentsCWProxy get copyWith =>
      _$AiPrepareBookingArgumentsCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AiPrepareBookingArguments _$AiPrepareBookingArgumentsFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('AiPrepareBookingArguments', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['slotRef']);
  final val = AiPrepareBookingArguments(
    slotRef: $checkedConvert('slotRef', (v) => v as String),
  );
  return val;
});

Map<String, dynamic> _$AiPrepareBookingArgumentsToJson(
  AiPrepareBookingArguments instance,
) => <String, dynamic>{'slotRef': instance.slotRef};
