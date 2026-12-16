// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'ai_bridge_request_choices_inner.dart';

// **************************************************************************
// CopyWithGenerator
// **************************************************************************

abstract class _$AiBridgeRequestChoicesInnerCWProxy {
  AiBridgeRequestChoicesInner ref(String ref);

  AiBridgeRequestChoicesInner kind(AiBridgeRequestChoicesInnerKindEnum kind);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiBridgeRequestChoicesInner(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiBridgeRequestChoicesInner(...).copyWith(id: 12, name: "My name")
  /// ```
  AiBridgeRequestChoicesInner call({
    String ref,
    AiBridgeRequestChoicesInnerKindEnum kind,
  });
}

/// Callable proxy for `copyWith` functionality.
/// Use as `instanceOfAiBridgeRequestChoicesInner.copyWith(...)` or call `instanceOfAiBridgeRequestChoicesInner.copyWith.fieldName(value)` for a single field.
class _$AiBridgeRequestChoicesInnerCWProxyImpl
    implements _$AiBridgeRequestChoicesInnerCWProxy {
  const _$AiBridgeRequestChoicesInnerCWProxyImpl(this._value);

  final AiBridgeRequestChoicesInner _value;

  @override
  AiBridgeRequestChoicesInner ref(String ref) => call(ref: ref);

  @override
  AiBridgeRequestChoicesInner kind(AiBridgeRequestChoicesInnerKindEnum kind) =>
      call(kind: kind);

  /// Creates a new instance with the provided field values.
  /// Omitted fields keep their values; explicit `null` clears nullable fields.
  /// The public API rejects `null` for non-nullable fields. To update a single field use `AiBridgeRequestChoicesInner(...).copyWith.fieldName(value)`.
  ///
  /// Example:
  /// ```dart
  /// AiBridgeRequestChoicesInner(...).copyWith(id: 12, name: "My name")
  /// ```
  @override
  AiBridgeRequestChoicesInner call({
    Object? ref = const $CopyWithPlaceholder(),
    Object? kind = const $CopyWithPlaceholder(),
  }) {
    return AiBridgeRequestChoicesInner(
      ref: ref == const $CopyWithPlaceholder() || ref == null
          ? _value.ref
          // ignore: cast_nullable_to_non_nullable
          : ref as String,
      kind: kind == const $CopyWithPlaceholder() || kind == null
          ? _value.kind
          // ignore: cast_nullable_to_non_nullable
          : kind as AiBridgeRequestChoicesInnerKindEnum,
    );
  }
}

extension $AiBridgeRequestChoicesInnerCopyWith on AiBridgeRequestChoicesInner {
  /// Returns a callable class used to build a new instance with modified fields.
  /// Example: `instanceOfAiBridgeRequestChoicesInner.copyWith(...)` or `instanceOfAiBridgeRequestChoicesInner.copyWith.fieldName(...)`.
  // ignore: library_private_types_in_public_api
  _$AiBridgeRequestChoicesInnerCWProxy get copyWith =>
      _$AiBridgeRequestChoicesInnerCWProxyImpl(this);
}

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AiBridgeRequestChoicesInner _$AiBridgeRequestChoicesInnerFromJson(
  Map<String, dynamic> json,
) => $checkedCreate('AiBridgeRequestChoicesInner', json, ($checkedConvert) {
  $checkKeys(json, requiredKeys: const ['ref', 'kind']);
  final val = AiBridgeRequestChoicesInner(
    ref: $checkedConvert('ref', (v) => v as String),
    kind: $checkedConvert(
      'kind',
      (v) => $enumDecode(_$AiBridgeRequestChoicesInnerKindEnumEnumMap, v),
    ),
  );
  return val;
});

Map<String, dynamic> _$AiBridgeRequestChoicesInnerToJson(
  AiBridgeRequestChoicesInner instance,
) => <String, dynamic>{
  'ref': instance.ref,
  'kind': _$AiBridgeRequestChoicesInnerKindEnumEnumMap[instance.kind]!,
};

const _$AiBridgeRequestChoicesInnerKindEnumEnumMap = {
  AiBridgeRequestChoicesInnerKindEnum.clinic: 'clinic',
  AiBridgeRequestChoicesInnerKindEnum.slot: 'slot',
  AiBridgeRequestChoicesInnerKindEnum.source_: 'source',
};
